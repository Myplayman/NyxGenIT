import test from 'node:test'
import assert from 'node:assert/strict'
import { makeAllowed } from './signinLimit.ts'

test('sign-ins: max tries per address, then refused until the window passes', () => {
  const allowed = makeAllowed(3, 1000)
  assert.deepEqual([1, 2, 3, 4].map(() => allowed('a', 0)), [true, true, true, false])
  assert.equal(allowed('b', 0), true) // other addresses are not affected
  assert.equal(allowed('a', 1001), true)
})

test('enquiries: only the right key gets in, and only known fields are kept', async () => {
  const { keyOk, pickEnquiry } = await import('./enquiryIntake.ts')
  assert.equal(keyOk('secret-key', 'secret-key'), true)
  assert.equal(keyOk('secret-kez', 'secret-key'), false)
  assert.equal(keyOk('anything', undefined), false) // no key configured: closed
  assert.equal(keyOk(undefined, 'secret-key'), false)
  assert.deepEqual(pickEnquiry({ name: 'A', email: 'a@b.co', id: 'x', emailed: 'yes', message: 'm'.repeat(6000) }), {
    name: 'A', email: 'a@b.co', message: 'm'.repeat(5000), emailed: false,
  })
})
