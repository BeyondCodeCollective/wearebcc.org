#!/bin/sh
# Resets a LOCAL Payload database so its migrations match src/payload/migrations and every
# seeded page is in it: drops the database, recreates it, runs all migrations, runs the seed.
# It refuses anything that is not on localhost, and reads the host before it runs anything.
# Usage: sh scripts/reset-local-cms.sh [database-url]
#   default: postgres://localhost:5432/wearebcc_payload
# PAYLOAD_SECRET comes from the environment or .env.local; a throwaway value is used if neither has one.
set -e
URL="${1:-postgres://localhost:5432/wearebcc_payload}"

is_local() {
  echo "$1" | grep -Eq '^postgres(ql)?://([^@/]*@)?(localhost|127\.0\.0\.1)(:[0-9]+)?/[A-Za-z0-9_]+(\?.*)?$'
}
if ! is_local "$URL"; then
  echo "Refusing: the database host is not localhost." >&2
  exit 1
fi
# PAYLOAD_DATABASE_URL wins over DATABASE_URI in src/payload.config.ts, so a stray one would redirect the seed.
unset PAYLOAD_DATABASE_URL
export DATABASE_URI="$URL"
export PAYLOAD_SECRET="${PAYLOAD_SECRET:-local-reset-secret}"
# Uploads go to local disk (media/) when no Blob token is set.
unset PAYLOAD_READ_WRITE_TOKEN

DB=$(echo "$URL" | sed -E 's#^[^/]*//[^/]*/([A-Za-z0-9_]+).*#\1#')
ADMIN=$(echo "$URL" | sed -E 's#/[A-Za-z0-9_]+(\?.*)?$#/postgres#')
echo "Resetting $DB on localhost"
psql "$ADMIN" -v ON_ERROR_STOP=1 -c "DROP DATABASE IF EXISTS \"$DB\" WITH (FORCE)" -c "CREATE DATABASE \"$DB\""
npx payload migrate
npx payload migrate:status
npx payload run src/payload/seed.ts
