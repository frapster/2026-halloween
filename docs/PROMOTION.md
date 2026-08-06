# Zabble promotion ladder (2026-halloween)

Modeled on the bosnet-app promotion pipeline: a branch ladder where each rung
has its own environment, migrations only ever reach a database through CI, and
the final rung is a deliberate human act.

```
mkdevx ─┐
        ├─ PR ─▶ tot-dev ── PR ─▶ tot-stg ── PR ─▶ main
frapdevx┘           │                │               │
                    ▼                ▼               ▼
              zab-dev env      zab-stg env     production (manual only)
        Vercel preview alias  Vercel preview   DB Deliver (prod) dispatch;
        + Supabase zab-dev    + Supabase       NO Vercel prod deploy from
          branch DB             zab-stg DB       this repo, ever
```

## Branches

| Branch | Role |
|---|---|
| `mkdevx`, `frapdevx` | Personal working branches. PR into `tot-dev`. |
| `tot-dev` | Integration branch. Every push delivers to the **zab-dev** environment. |
| `tot-stg` | Staging branch. Receives promotion PRs from `tot-dev`; every push delivers to **zab-stg**. |
| `main` | Terminal rung. Receives promotion PRs from `tot-stg`. No automatic delivery. |

Promotion PRs are opened by the **Promote** workflow (Actions → Promote →
choose the rung). Merging the PR is the human gate — the merge push is what
triggers the tier's delivery workflow. Merge promotion PRs with a **merge
commit** (not squash) so the ladder branches share history.

## Environments

| Tier | Vercel (project `zabble`) | Supabase (project Zabble `magjbgearkjycpqtvaes`) |
|---|---|---|
| dev | Preview aliased to `zabble-tot-dev.vercel.app` | Branch `zab-dev`, ref `rytnjwfjvjmxopjkspaz` |
| stg | Preview aliased to `zabble-tot-stg.vercel.app` | Branch `zab-stg`, ref `horzhxxqryqrkazmryvy` |
| prod | **None from this repo** — `zabble.social` / `zabble.net` belong to the Zabble app | Parent Zabble database, via manual `DB Deliver (prod)` only |

Both Vercel environments are *preview* deployments on the existing `zabble`
project (team **Eikon Digital Solutions**), so they can never touch the
production domains. `vercel.json` in this repo overrides the project's
Next.js settings with this app's Vite build. If the project has Deployment
Protection enabled, preview URLs require Vercel authentication — grant the
team access or add protection bypass as needed. The aliases above are
defaults; if a `*.vercel.app` name is unavailable, change the
`vercel_alias` input in `.github/workflows/deploy-dev.yml` / `deploy-stg.yml`
(e.g. to a subdomain of `zabble.net`).

## Migrations

- SQL files live in `supabase/migrations/`, named `YYYYMMDDHHMMSS_name.sql`,
  applied in filename order by `scripts/db-migrate.sh`.
- The Zabble database is **shared with the Zabble app**. All game objects go
  in the `hallo26` schema (see the baseline migration). Never modify the
  Zabble app's tables or its `supabase_migrations` history from this repo.
- Applied versions are tracked in `public.hallo26_migrations`, so delivery is
  idempotent — each database applies only what it hasn't seen.
- A migration merges to `tot-dev` → lands on zab-dev; promote to `tot-stg` →
  lands on zab-stg; promote to `main` + manual dispatch → lands on prod.
  Never apply migrations to any of these databases by hand or from a client.

## Required GitHub Actions secrets

| Secret | Value |
|---|---|
| `VERCEL_TOKEN` | Personal token from vercel.com → Account Settings → Tokens (scoped to Eikon Digital Solutions) |
| `VERCEL_ORG_ID` | `team_OTV0zdY6gK3vjTwFkucM47eq` |
| `VERCEL_PROJECT_ID` | `prj_WdR72rsh2R3k1YKC3cpn5xhL5eRJ` |
| `ZAB_DEV_DB_URL` | zab-dev branch **session pooler** connection string |
| `ZAB_STG_DB_URL` | zab-stg branch **session pooler** connection string |
| `ZAB_PROD_DB_URL` | Production Zabble session pooler string — set only when prod delivery is first needed |

Get each database URL from the Supabase dashboard: select the branch in the
branch picker → Connect → **Session pooler** (GitHub runners are IPv4-only,
so the direct `db.<ref>.supabase.co` host will not work). Include the
database password in the URL.

## Bootstrap checklist

1. Merge this setup branch into `main`.
2. Fast-forward the ladder branches so they contain the workflows:
   `git checkout tot-dev && git merge main` (repeat for `tot-stg`; `mkdevx` /
   `frapdevx` pick it up on their next sync with `tot-dev`).
3. Add the six secrets above (repo Settings → Secrets and variables → Actions).
4. Push any commit to `tot-dev` and watch **zab-dev delivery** run end to end.
5. Optional hardening: protect `tot-stg` and `main` (require PRs + CI Check),
   and add required reviewers to the `zab-prod` GitHub environment so prod
   dispatch needs an approval.

## Rules (carried over from the bosnet model)

1. Work flows one direction: working branch → tot-dev → tot-stg → main.
   Never push directly to tot-stg or main.
2. Databases are written by CI only. No client, MCP, or manual path.
3. Promotion is a human act: the Promote workflow opens the PR, a person
   merges it.
4. Prod is deliberate: dispatching **DB Deliver (prod)** requires main, a
   typed confirmation, and (once configured) environment approval. This repo
   never deploys Vercel production.
