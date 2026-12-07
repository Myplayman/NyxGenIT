import test from 'node:test'
import assert from 'node:assert/strict'
import { makeAllowed } from './signinLimit.ts'

test('sign-ins: max tries per address, then refused until the window passes', () => {
  const allowed = makeAllowed(3, 1000)
  assert.deepEqual([1, 2, 3, 4].map(() => allowed('a', 0)), [true, true, true, false])
  assert.equal(allowed('b', 0), true) // other addresses are not affected
  assert.equal(allowed('a', 1001), true)
})
