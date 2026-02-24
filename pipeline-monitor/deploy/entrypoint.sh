#!/bin/sh
set -e

echo "==> Pipeline Monitor starting..."
echo "    Repo: ${GITHUB_OWNER}/${GITHUB_REPO}"

# Ensure data directory exists
mkdir -p /app/data

# Point SQLite at persistent volume
export DATABASE_URL="file:/app/data/pipeline.db"

# Run Prisma migrations safely
echo "==> Running database migrations..."
node /app/node_modules/prisma/build/index.js db push --skip-generate 2>&1

# Check if database is empty
ROW_COUNT=$(node -e "
const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();
p.pipelineRun.count()
  .then(c => console.log(c))
  .catch(() => console.log(0))
  .finally(() => p.\$disconnect());
" 2>/dev/null || echo "0")

if [ "$ROW_COUNT" = "0" ]; then
  echo "==> Empty database detected."
  echo "==> Skipping auto-seed (tsx not available in standalone build)."
  echo "==> To seed manually run: npx prisma db seed"
else
  echo "==> Database has $ROW_COUNT pipeline runs."
fi

echo "==> Starting server on port ${PORT:-3001}..."
exec node server.js
