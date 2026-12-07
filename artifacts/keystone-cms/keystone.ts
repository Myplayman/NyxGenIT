import { config } from '@keystone-6/core'
import { lists } from './schema'
import { withAuth, session } from './auth'
import { limitSignIns } from './signinLimit'
import { enquiryIntake } from './enquiryIntake'

const frontendOrigins = [
  'https://www.nyxgenit.com',
  'https://nyxgenit.com',
  process.env.FRONTEND_URL,
  ...(process.env.NODE_ENV !== 'production'
    ? ['http://localhost:5173', 'http://localhost:3000']
    : []),
].filter(Boolean) as string[]

export default withAuth(
  config({
    ui: {
      // Logo and brand CSS are in admin/config.tsx — Keystone auto-discovers
      // admin/config and transpiles it via transpilePackages: ['../../admin'].
      favicon: 'https://www.nyxgenit.com/favicon.svg',
    },
    db: {
      provider: 'postgresql',
      url: process.env.DATABASE_URL!,
      enableLogging: process.env.NODE_ENV !== 'production',
    },
    lists,
    session,
    server: {
      port: parseInt(process.env.PORT ?? '3001'),
      cors: { origin: frontendOrigins, credentials: true },
      extendExpressApp: (app, context) => {
        // Behind exactly one proxy (Railway): req.ip is the visitor, so sign-in limits are per visitor.
        app.set('trust proxy', 1)
        app.use('/api/graphql', limitSignIns)
        // Contact form enquiries from the website server, saved even when email fails.
        app.post('/api/enquiries', enquiryIntake(context))
        app.get('/api/healthz', (_req, res) => {
          res.json({ ok: true })
        })
      },
    },
  }),
)
