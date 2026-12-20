#!/usr/bin/env bash
# Only for a dedicated Actions runner with a disposable PostgreSQL service.
set -euo pipefail
[[ "${GITHUB_ACTIONS:-}" = true ]]
export ADMIN_URL=postgres://postgres:disposable@127.0.0.1:5432/postgres
export DATABASE_URL=postgres://tracestack_app:runtime@127.0.0.1:5432/postgres
export FRONTEND_ORIGIN=http://127.0.0.1:3000

psql "$ADMIN_URL" -X -v ON_ERROR_STOP=1 -f backend/db/provision.sql
psql "$ADMIN_URL" -X -v ON_ERROR_STOP=1 <<'SQL'
ALTER ROLE tracestack_migrator PASSWORD 'migration';
ALTER ROLE tracestack_app PASSWORD 'runtime';
SQL
for migration in backend/migrations/*.sql; do
  psql postgres://tracestack_migrator:migration@127.0.0.1:5432/postgres -X -1 -v ON_ERROR_STOP=1 -f "$migration"
done
psql "$ADMIN_URL" -X -v ON_ERROR_STOP=1 -f backend/db/finish_provision.sql
HOST=127.0.0.1 PORT=8080 JWT_SECRET="$(openssl rand -hex 32)" backend/target/debug/api &
api=$!
pnpm exec next start --port 3000 --hostname 127.0.0.1 &
web=$!
trap 'kill "$web" "$api" || true' EXIT
curl -fsS --retry 12 --retry-connrefused --retry-delay 1 "$NEXT_PUBLIC_API_URL/ready"
curl -fsS --retry 12 --retry-connrefused --retry-delay 1 "$FRONTEND_ORIGIN/login" >/dev/null
node e2e/auth.mjs
