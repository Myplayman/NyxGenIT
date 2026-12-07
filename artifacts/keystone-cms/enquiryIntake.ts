import { timingSafeEqual } from 'node:crypto'
import type { Request, Response } from 'express'

const BODY_LIMIT = 50 * 1024
const FIELDS = ['name', 'email', 'company', 'phone', 'service', 'message'] as const

/** Constant-time check of the shared key the website server sends. No key configured: nothing gets in. */
export function keyOk(given: unknown, expected: string | undefined): boolean {
  if (!expected || typeof given !== 'string') return false
  const a = Buffer.from(given)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

/** Keeps only the enquiry's own text fields, as strings of sane length. */
export function pickEnquiry(body: unknown) {
  const src = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>
  const data: Record<string, string | boolean> = {}
  for (const f of FIELDS) if (typeof src[f] === 'string') data[f] = (src[f] as string).slice(0, 5000)
  data.emailed = src.emailed === true
  return data
}

/**
 * POST /api/enquiries from the website server (header x-enquiry-key = ENQUIRY_KEY).
 * Saves the enquiry so it is never lost, whatever happened to the email.
 */
export function enquiryIntake(context: any) {
  return (req: Request, res: Response) => {
    if (!keyOk(req.get('x-enquiry-key'), process.env.ENQUIRY_KEY)) {
      res.status(401).json({ error: 'unauthorized' })
      return
    }
    const chunks: Buffer[] = []
    let size = 0
    req.on('data', (c: Buffer) => {
      size += c.length
      if (size <= BODY_LIMIT) chunks.push(c)
    })
    req.on('end', async () => {
      if (size > BODY_LIMIT) return void res.status(413).json({ error: 'too_large' })
      let data
      try {
        data = pickEnquiry(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'))
      } catch {
        return void res.status(400).json({ error: 'invalid_json' })
      }
      if (!data.name || !data.email) return void res.status(400).json({ error: 'missing_fields' })
      try {
        await context.sudo().db.Enquiry.createOne({ data })
        res.status(201).json({ ok: true })
      } catch (err) {
        console.error('Could not save enquiry', err)
        res.status(500).json({ error: 'save_failed' })
      }
    })
  }
}
