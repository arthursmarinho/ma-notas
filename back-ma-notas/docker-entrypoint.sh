#!/bin/sh
set -e

if [ -n "$DIRECT_URL" ] || [ -n "$DATABASE_URL" ]; then
  echo "Running prisma migrate deploy..."
  npx prisma migrate deploy
fi

exec "$@"
