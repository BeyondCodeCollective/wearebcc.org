#!/bin/sh
# Runs Payload migrations first when this build has a CMS database, then builds.
# Preview and Production each connect their own Neon database under the PAYLOAD_ prefix
# (PAYLOAD_DATABASE_URL). A build without one skips straight to next build and the pages
# use their file copy. Migrations run against the database before the new code ships, so a
# failed migration fails the build and the live deployment keeps running.
set -e
if [ -n "$DATABASE_URI" ] || [ -n "$PAYLOAD_DATABASE_URL" ]; then
  # Without a secret Payload cannot start, and every page would quietly fall back to its file copy.
  if [ -z "$PAYLOAD_SECRET" ]; then
    echo "PAYLOAD_SECRET is not set for this environment, but a CMS database is. Set it in Vercel." >&2
    exit 1
  fi
  npx payload migrate
fi
next build
