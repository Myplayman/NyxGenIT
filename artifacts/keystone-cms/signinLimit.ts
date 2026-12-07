import type { Request, Response, NextFunction } from 'express'

const MAX = 10
const WINDOW_MS = 15 * 60_000
const BODY_LIMIT = 100 * 1024 // same as Keystone's own JSON parser default

/** True while `key` has made fewer than MAX sign-in attempts in the last WINDOW_MS. */
export function makeAllowed(max = MAX, windowMs = WINDOW_MS) {
  // shortcut: counts live in this process only, move them to a shared store if the CMS ever runs on more than one instance.
  const hits = new Map<string, number[]>()
  return (key: string, now = Date.now()) => {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
    if (recent.length >= max) return false
    recent.push(now)
    hits.set(key, recent)
    if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k)
    return true
  }
}

const allowed = makeAllowed()

/**
 * Keystone has no limit on wrong passwords. This reads the GraphQL body first,
 * refuses a sign-in after MAX tries per address, then hands the parsed body on
 * (req._body tells Keystone's own parser it is already done).
 */
export function limitSignIns(req: Request, res: Response, next: NextFunction) {
  if (req.method !== 'POST' || !req.is('application/json')) return next()
  const chunks: Buffer[] = []
  let size = 0
  req.on('data', (c: Buffer) => {
    size += c.length
    if (size <= BODY_LIMIT) chunks.push(c)
  })
  req.on('end', () => {
    if (size > BODY_LIMIT) {
      res.status(413).json({ errors: [{ message: 'Request too large' }] })
      return
    }
    const raw = Buffer.concat(chunks).toString('utf8')
    try {
      req.body = JSON.parse(raw || '{}')
    } catch {
      res.status(400).json({ errors: [{ message: 'Invalid JSON' }] })
      return
    }
    ;(req as Request & { _body?: boolean })._body = true
    if (raw.includes('authenticateUserWithPassword') && !allowed(req.ip ?? 'unknown')) {
      res.status(429).json({ errors: [{ message: 'Too many sign-in attempts. Please wait 15 minutes and try again.' }] })
      return
    }
    next()
  })
}
