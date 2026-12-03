#!/bin/bash
set -e

if [ "$RAILWAY_SERVICE_NAME" = "Keystone" ]; then
  echo "==> Starting Keystone CMS"
  pnpm --filter @workspace/keystone-cms run db:push
  pnpm --filter @workspace/keystone-cms run seed
  pnpm --filter @workspace/keystone-cms run start
else
  echo "==> Starting NyxGenIT API server"
  NODE_ENV=production node --enable-source-maps ./artifacts/api-server/dist/index.mjs
fi
