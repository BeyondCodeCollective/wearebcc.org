#!/bin/sh
# Runs Payload migrations first when this build has a CMS database, then builds.
# Builds without one (production today) skip straight to next build and Home uses its file copy.
set -e
if [ -n "$DATABASE_URI" ] || [ -n "$PAYLOAD_DATABASE_URL" ]; then
  npx payload migrate
fi
next build
