# VISHREA STUDIO — Development Guide

## 1. Quick Start

```powershell
# Install root (server) and client dependencies
npm install
cd vishrea-react && npm install && cd ..

# Start backend (port 3000) and frontend Vite dev server (port 5173)
npm run dev          # Express API + background jobs
npm run dev:client   # Vite dev server with /api and /uploads proxy to :3000
```

## 2. Key Commands

| Command | Purpose |
|---|---|
| `npm start` | Run unified production server (`node server.js`) |
| `npm run build` | Build React SPA (`vishrea-react/dist/`) + Brotli/Gzip precompress (`scripts/precompress.js`) |
| `npm run lint` | Run `oxlint src` on the React frontend |
| `npm run test:unit` | Run standalone unit tests (no DB required) |
| `npm test` | Run full test suite (requires isolated PostgreSQL via `npm run test:docker`) |
| `npm run migrate` | Apply pending SQL migrations + seed missing `legal_pages` from `shared/content/policies.js` |

## 3. Adding Shared Code

- Place framework-independent code (config, copy, SEO builders, pure validation) inside `shared/`.
- Rules for `shared/`:
  - **No** React imports.
  - **No** `window` / `document` / `localStorage` access.
  - **No** Node-only APIs (`fs`, `path`, `process.env`).
- Never import from `vishrea-react/src/` inside `api/`, `lib/`, `scripts/`, or `server.js`.
- Never expose `SUPABASE_SERVICE_ROLE_KEY`, Razorpay secrets, or Resend API keys to `shared/` or `vishrea-react/`.

## 4. Deployment

- Single unified Node.js service serving both `/api/*` and built SPA (`vishrea-react/dist/`).
- Health check: `GET /api/health` (`200` when DB healthy, `503` otherwise).
- Production static assets under `/assets/*` are served precompressed (`.br` / `.gz`) with immutable 1-year caching.
