#!/usr/bin/env bash
# Applies supabase/migrations/*.sql in filename order to the database at
# $DB_URL, recording applied versions in public.hallo26_migrations so reruns
# are no-ops. Uses its own tracking table (not supabase_migrations) because
# the Zabble database is shared with the Zabble app, whose CLI-managed
# migration history must not be touched from this repo.
set -euo pipefail

: "${DB_URL:?DB_URL is required (Supabase session-pooler connection string)}"
MIGRATIONS_DIR="$(cd "$(dirname "$0")/.." && pwd)/supabase/migrations"

psql "$DB_URL" -v ON_ERROR_STOP=1 -q -c "
  create table if not exists public.hallo26_migrations (
    version    text primary key,
    name       text not null,
    applied_at timestamptz not null default now()
  );"

applied=0
skipped=0
shopt -s nullglob
for file in "$MIGRATIONS_DIR"/*.sql; do
  base="$(basename "$file" .sql)"
  version="${base%%_*}"
  name="${base#*_}"
  exists="$(psql "$DB_URL" -tA -v ON_ERROR_STOP=1 \
    -c "select 1 from public.hallo26_migrations where version = '${version}'")"
  if [ "$exists" = "1" ]; then
    skipped=$((skipped + 1))
    continue
  fi
  echo "Applying ${base}"
  psql "$DB_URL" --single-transaction -v ON_ERROR_STOP=1 -q \
    -f "$file" \
    -c "insert into public.hallo26_migrations (version, name) values ('${version}', '${name}');"
  applied=$((applied + 1))
done

echo "Migrations complete: ${applied} applied, ${skipped} already up to date."
