#!/bin/bash
set -e

if [ "$RAILWAY_SERVICE_NAME" = "Keystone" ]; then
  echo "==> Building Keystone CMS"
  pnpm --filter @workspace/keystone-cms run build
else
  echo "==> Building NyxGenIT website + API server"
  pnpm --filter @workspace/nyxgenit-website run build
  pnpm --filter @workspace/api-server run build
fi
