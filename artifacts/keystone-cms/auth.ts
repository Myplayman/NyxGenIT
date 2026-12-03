import { createAuth } from '@keystone-6/auth'
import { statelessSessions } from '@keystone-6/core/session'

const { withAuth } = createAuth({
  listKey: 'User',
  identityField: 'email',
  secretField: 'password',
  sessionData: 'id name email',
  // The public /init page creates the first admin while the user table is empty, so it is off unless
  // CMS_ALLOW_INIT=1 is set for that one deploy (a new or restored database).
  ...(process.env.CMS_ALLOW_INIT === '1' && {
    initFirstItem: { fields: ['name', 'email', 'password'] },
  }),
})

const session = statelessSessions({
  maxAge: 60 * 60 * 24 * 30,
  secret: process.env.SESSION_SECRET!,
})

export { withAuth, session }
