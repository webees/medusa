#!/bin/sh
set -eu

cd /app

pnpm exec medusa db:migrate

if [ -n "${ADMIN_EMAIL:-}" ] && [ -n "${ADMIN_patterns:-}" ]; then
  pnpm exec medusa user -e "$ADMIN_EMAIL" -p "$ADMIN_patterns" || true
fi

cd /app/.medusa/server

exec /app/node_modules/.bin/medusa start
