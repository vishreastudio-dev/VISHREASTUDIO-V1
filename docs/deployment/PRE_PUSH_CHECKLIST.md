# VISHREA STUDIO — Pre-Push Checklist

**Branch:** `main`  
**Remote:** `origin` → `https://github.com/vishreastudio-dev/VISHREASTUDIO-V1.git`  
**Date:** 2027-01-01  
**Verdict:** **CONDITIONAL — READY FOR OWNER REVIEW** *(2 code security fixes applied post-`6375441`; live `npm audit` found 1 moderate root / 2 high client advisories with `fixAvailable: true`; Docker PostgreSQL integration tests remain NOT RUN)*

---

## 1. Git Status Snapshot (Unstaged)

| Status | Count | Meaning |
| :--- | ---: | :--- |
| Staged | 0 | Nothing staged yet |
| `M` (Modified) | 21 | Entry shim (`server.js`), `package.json`, `nodemon.json`, `.gitignore`, `.env.example`, scripts, `start.ps1`/`start.sh`, `README.md` |
| `D` (Deleted / relocated) | 258 | Relocated `api/`, `lib/`, `migrations/`, `test/`, `vishrea-react/` paths + removed `.openqodex/`, `.env.development.example`, `.env.production.example` |
| `??` (Untracked new dirs/files) | 14 | `client/`, `server/`, `shared/`, `database/`, `tests/node/`, 7 architecture/deployment docs, `.agents/`, `skills-lock.json` |

> **Important:** Verify `.\gh auth status` shows **`vishreastudio-dev`** before running `git push` (previous push returned HTTP 403 when authenticated as `VaishalMalu`).

---

## 2. Environment & Secret Verification (Names Only — No Values)

- **Active env files on disk:** `.env` (git-ignored local dev, includes `VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY`), `.env.example` (single canonical tracked template), `.env.production` (untracked local reference — owner review).
- **Removed duplicate env files:** `.env.development.example`, `.env.production.example`, `client/.env`, `client/.env.example`.
- **Vite config:** `client/vite.config.js` sets `envDir: '..'` so Vite reads public `VITE_*` variables from root `.env`.
- **Tracked env check (`git ls-files`):** Only `.env.example` remains active; the two removed templates are pending deletion (`D`). No real `.env` file is tracked.
- **Bundle secret scan (`client/dist/assets/*.js`):** **0** private secret key names found (`SUPABASE_SERVICE_ROLE_KEY`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `JWT_SECRET`, `RESEND_API_KEY`, `DATABASE_URL`, `service_role`).
- **Note:** `PRODUCTION_SUPABASE_PROJECT_REF` is unset in local `.env` (`npm run check:env` warns guard is not armed).

---

## 3. Cleanup Classification

| Path | Status | Reason |
| :--- | :--- | :--- |
| `client/`, `server/`, `shared/`, `database/`, `tests/`, `scripts/`, `public/`, `docs/` | **KEEP** | Active modular-monolith application |
| `postman/`, `.postman/` | **KEEP** | Active API QA / Newman config (14 references) |
| `.agents/` | **KEEP** | Active AI workflow skills (untracked) |
| `scratch/`, `gh.cmd`, `git.cmd` | **KEEP LOCAL** | Git-ignored local utilities |
| `.openqodex/` | **REMOVED** | 0 code/config references (recoverable before commit via `git restore .openqodex/`) |
| `.env.development.example`, `.env.production.example`, `client/.env*` | **REMOVED** | Consolidated into root `.env` / `.env.example` |
| `supabase_complete_schema.sql` | **OWNER REVIEW** | 0 code/config hits; keep until verified superseded by `database/migrations/001–030` |
| `skills-lock.json` | **OWNER REVIEW** | Untracked agent skills lockfile |
| `.env.production` | **OWNER REVIEW** | Untracked local reference; delete once confirmed in host secret store (clears Vite warning) |

---

## 4. Verification Results

| Check | Status | Details |
| :--- | :--- | :--- |
| `npm run check:env` | **PASS (WARN)** | No secrets exposed; `PRODUCTION_SUPABASE_PROJECT_REF` unset in local `.env` |
| All 20 server modules + `server.js` load | **PASS** | `ALL_20_MODULES_OK` (all 12 domains physically migrated, 43 impl files) |
| Compatibility shim integrity | **PASS** | 0 shims > 400 bytes (pure re-exports, zero duplicated logic) |
| Boundaries (`server→client`, `client→server`, `shared→react/dom`) | **PASS** | `0 | 0 | 0` |
| Migrations (`database/migrations/`) | **PASS** | 30 SQL files (`001_initial.sql`–`030_supabase_auth_integration.sql`), untouched |
| Express ephemeral route probe | **PASS** | `/robots.txt` `200`, `/membership` `200`, `/api/does-not-exist` `404`, `/llms.txt` `200`, `/api/membership` `401`, `/api/account` `401`, `/api/admin/ops` `401`, `/api/wardrobe` `401`, `/api/orders` `401` |
| `npm run test:unit` | **PASS** | 14/14 passed, 0 failed, 0 skipped (901ms) |
| `npm run lint` | **PASS** | 0 errors, 68 pre-existing warnings across 87 files |
| `npm run build` | **PASS** | Built in 1.34s, Brotli precompressed (`16380 KB → 3693 KB`) |
| Bundle secret scan | **PASS** | 0 private secret key names in `client/dist/assets/*.js` |
| `git diff --check` | **PASS** | 0 whitespace errors |
| `npm test` (PostgreSQL integration) | **NOT RUN** | Docker daemon not running (`open //./pipe/docker_engine: The system cannot find the file specified`) |
| Live `/api/health` | **NOT RUN** | Skipped intentionally to avoid connecting to remote/production DB |

---

## 5. Exact Reviewed Staging & Push Commands

```powershell
# 1. Inspect changes and verify GitHub account is vishreastudio-dev
git status --short
.\gh auth status

# 2. Stage explicitly (excludes .agents/ and skills-lock.json unless desired)
git add .env.example .gitignore README.md nodemon.json package.json server.js start.ps1 start.sh scripts/ server/ shared/ database/ tests/node/ client/ docs/architecture/ docs/deployment/PRE_PUSH_CHECKLIST.md
git add -u api/ lib/ migrations/ test/ vishrea-react/ scripts/seed-demo.sql .openqodex/ .env.development.example .env.production.example

# 3. Review staged diff (Git detects moved files as renames)
git diff --cached --stat

# 4. Commit and push when approved
git commit -m "chore: finalize client-server modular monolith restructuring"
git push origin main
```
