# Vishrea Studio

> Curated womenswear, limited-edition one-of-one silhouettes, and the **Walkin Wardrobe** membership platform ([vishreastudio.com](https://vishreastudio.com)).

[![Production Readiness](https://img.shields.io/badge/Production%20Status-READY%20(GO)-brightgreen)](docs/audits/SUPABASE_AUTH_FINAL_INDEPENDENT_VERIFICATION.md)
[![Test Suite](https://img.shields.io/badge/Tests-75%2F75%20Passing-success)](docs/maintenance/POST_CLEANUP_REGRESSION_REPORT.md)
[![Architecture](https://img.shields.io/badge/Architecture-Modular%20Monolith-blue)](docs/architecture/SUPABASE_AUTH_ARCHITECTURE.md)
[![SEO & AEO](https://img.shields.io/badge/SEO%2FAEO%2FGEO-Optimized-purple)](docs/seo/PREMIUM_PRO_SEO_AEO_GEO_REPORT.md)

---

## 1. Project Overview

Vishrea Studio is an independent fashion label and physical atelier based in Electronic City Phase 2, Bengaluru, India. The digital platform provides:
- **One-of-One Silhouettes**: A digital storefront where exclusive pieces are sold once and never restocked.
- **Walkin Wardrobe Membership**: A recurring private wardrobe tier offering monthly credits, 48-hour early drop access, complimentary batched courier delivery, and styling consultations.
- **On-Device Personal Styling**: Privacy-preserving on-device facial tone analysis matching apparel palettes to individual undertones without photo upload.
- **Owner Admin Console**: A phone-friendly operational dashboard managing products, orders, exchanges, members, store credits, and business metrics.

### Recent Updates
- **Catalogue & Premium Collection**: Removed the in-stock filter, moved Categories into the catalogue hero, added a dedicated **Premium** collection (`/catalogue?collection=premium`), and upgraded Admin product classification to **Regular – Membership Eligible** vs **Premium – Direct Purchase Only** with a ₹2,500 price-based recommendation.
- **Membership & Gifting**: Added 3 membership tiers (₹999/mo · 2 credits, ₹1,499/mo · 3 credits, ₹1,899/mo · 4 credits with 2-month lock-in & early drop access), 30-day credit carry-over & no-refund policy FAQ, ₹100 off first month referral copy, Razorpay script preloading, and free shipping on carts ₹1,499+.
- **Wearer Profiles & Colour Analysis**: Renamed Size Profiles to **Wearer Profiles** (max 5 per user) with `Daughter` relationship, Birthday, and integrated Colour Profile linking to `/skin-tone` (saving colours only, never photos); made colour swatches compact and clickable to shop by colour.
- **Homepage & Orders**: Wired `TryTheLook` cards to uploaded products, updated `StyleInMotion` to a 4-column reel strip, updated `FeelTheDrape` with western-wear video and ₹599 consultation booking info, unified Order IDs (`order_number`) across portals, and enabled `#`-prefixed order search in Admin.

---

## 2. Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, React Router 7, Vite 8, Tailwind CSS, Lucide Icons, MediaPipe Face Detection |
| **Backend** | Node.js (≥ 20 LTS), Express 4, Native ESM |
| **Database** | PostgreSQL 16+ via `pg` connection pooling (Supabase Session Pooler) |
| **Authentication** | Supabase Auth Email OTP + Backend HTTP-Only JWT Cookie Exchange |
| **Payments** | Razorpay (Orders, Subscriptions, Auto-refunds, Idempotent Webhooks) |
| **Storage** | Supabase Storage (S3-compatible multi-bucket driver with signed upload URLs) |
| **Email Service** | Resend (Transactional OTP codes, order confirmations, dispatch tracking) |
| **Testing** | Node.js native test runner (`node --test`), k6 Load Engine, Newman Postman Runner |
| **Code Quality** | Biome / Oxlint, Brotli Precompression (`scripts/precompress.js`) |

---

## 3. Architecture Overview

Vishrea Studio is structured as a **client–server modular monolith** with server-side rendered OpenGraph metadata and static precompression:
1. **Entry Shim (`server.js`)**: Root production entrypoint delegating to `server/src/app.js` (exports `createApp` and `startBackgroundJobs`).
2. **Server Layer (`server/src/`)**: `app.js` (Express composition root), `api/` (domain REST routers & Razorpay webhook), and `lib/` (business logic: pricing, inventory, billing, auth, storage, SEO).
3. **Shared Layer (`shared/`)**: Framework-independent config (`site.js`, `heroCarousel.js`), content (`categories.js`, `faqs.js`, `pages.js`, `policies.js`), and SEO helpers (`productCopy.js`, `schema.js`).
4. **Database Layer (`database/`)**: 30 forward-only, transactional SQL migrations (`database/migrations/001–030`) and demo seed (`database/seeds/seed-demo.sql`).
5. **Client Layer (`client/`)**: React 19 single-page application precompressed with Brotli for sub-second page loads.
6. **AI Discoverability (`llms.txt`, SSR SEO)**: Dynamic Schema.org `ClothingStore` and `Product` JSON-LD graphs with GeoCoordinates and LLM knowledge grounding.

Detailed architecture specifications: [docs/architecture/FINAL_RESTRUCTURING_REPORT.md](docs/architecture/FINAL_RESTRUCTURING_REPORT.md) and [docs/architecture/SUPABASE_AUTH_ARCHITECTURE.md](docs/architecture/SUPABASE_AUTH_ARCHITECTURE.md).

---

## 4. Repository Structure

```text
VISHREA-STUDIO/
├── server.js          # Root production entry shim delegating to server/src/app.js
├── server/src/
│   ├── app.js         # Express composition root, middleware, routes, SEO & background jobs
│   ├── api/           # REST API endpoint definitions (Express routers & webhooks)
│   └── lib/           # Business logic: pricing, inventory, billing, auth, storage, SEO
├── shared/
│   ├── config/        # Framework-independent site & hero carousel config
│   ├── content/       # Shared categories, FAQs, pages & legal policies
│   └── seo/           # Shared product copy & Schema.org helpers
├── database/
│   ├── migrations/    # Sequential PostgreSQL migrations (001–030)
│   └── seeds/         # Demo seed SQL (development only)
├── public/            # Static assets served by backend SSR router
├── scripts/           # Operational, migration, precompress, load testing & maintenance CLI scripts
│   └── validation/    # Reusable integration and security audit scripts
├── tests/
│   ├── node/          # Node.js native test runner suites (*.test.js)
│   └── qa/            # Newman (Postman), k6 load scripts, end-to-end integration
├── postman/           # Postman collection & environment configuration
├── seo-rules/         # Accessibility, performance, and Schema.org standards
├── client/     # React 19 / Vite storefront client application
│   ├── public/        # Favicons, robots.txt, llms.txt, llms-full.txt
│   └── src/           # Storefront components, pages, context, and styles
├── docs/              # Centralized documentation organized by functional domain
│   ├── architecture/
│   ├── database/
│   ├── security/
│   ├── setup/
│   ├── deployment/
│   ├── testing/
│   ├── audits/
│   ├── seo/
│   └── maintenance/
├── .env.example              # Canonical configuration template (server + public VITE_* keys)
├── package.json              # Root package manifest
├── start.ps1                 # Windows automated launcher
└── start.sh                  # Linux / VPS automated launcher
```

---

## 5. Development Prerequisites

- **Node.js**: `v20.0.0` or higher (LTS recommended)
- **NPM**: `v10.0.0` or higher
- **PostgreSQL**: Local PostgreSQL 14+ instance or remote Supabase project
- **Git**: Installed and configured

---

## 6. Installation Instructions

Clone the repository and install dependencies for both the root backend and the React frontend:

```bash
# 1. Install backend dependencies
npm install

# 2. Install storefront dependencies
cd client && npm install && cd ..
```

---

## 7. Environment Setup

Copy the canonical template to root `.env` (Vite loads public `VITE_*` variables from the root via `envDir: '..'`):

```bash
cp .env.example .env
```

Key environment variables:
- `JWT_SECRET`: High-entropy 64+ hex string (`node -e "console.log(crypto.randomBytes(48).toString('hex'))"`).
- `DATABASE_URL`: PostgreSQL connection string (supports SSL and poolers).
- `SUPABASE_URL` & `SUPABASE_ANON_KEY`: Supabase project configuration for client auth.
- `SUPABASE_SERVICE_ROLE_KEY`: Server-side service key (never exposed to frontend).
- `RAZORPAY_KEY_ID` & `RAZORPAY_KEY_SECRET`: Razorpay gateway credentials.
- `STORAGE_DRIVER`: `local` for offline development; `supabase` for cloud staging/production.

---

## 8. Development Commands

```bash
# Start backend API with nodemon live reload (http://localhost:3000)
npm run dev

# Start frontend Vite dev server (http://localhost:5173)
npm run dev:client

# Automated one-click bootstrap (Windows PowerShell)
.\start.ps1

# Automated one-click bootstrap (Linux / macOS / VPS)
./start.sh
```

---

## 9. Frontend Build Commands

```bash
# Production storefront build with Brotli precompression
npm run build

# Build client assets only
npm run build:client
```

Build outputs are generated in `client/dist/` and precompressed to `.br` archives saving over 77% transfer bandwidth.

---

## 10. Backend Start Commands

```bash
# Run production Node.js server
npm start
```

---

## 11. Database Migration Instructions

Migrations are strictly sequential (`database/migrations/001_*.sql` through `database/migrations/030_*.sql`):

```bash
# Apply pending migrations
npm run migrate

# Seed demo catalogue data (development only; never in production)
npm run seed:demo

# Verify migration idempotency
node scripts/validation/test_migrations_idempotency.js
```

---

## 12. Testing Commands

```bash
# Execute complete test suite (75 tests, 100% pass)
npm test

# Run focused unit tests (pricing, signatures, gateway)
npm run test:unit

# Start isolated Docker PostgreSQL test database
npm run test:docker

# Stop Docker test database
npm run test:docker:stop

# Run k6 API load test
npm run loadtest
```

---

## 13. Lint Commands

```bash
# Run Oxlint / Biome static analysis across storefront code
npm run lint
```

---

## 14. SEO, AEO & GEO Validation

```bash
# Verify server-rendered SEO tags and Schema.org GeoCoordinates
node -e "import('./lib/seo.js').then(async m => console.log(await m.pageMeta({ path: '/', headers: {} })))"

# Test API endpoint discoverability and robots.txt
node scripts/validation/test_all_endpoints.js
```

Static AI discoverability files:
- `/llms.txt`: Standard LLM overview.
- `/llms-full.txt`: Full markdown knowledge base for Answer Engines.
- `/robots.txt`: AI crawler permissions for `GPTBot`, `PerplexityBot`, `ClaudeBot`.

---

## 15. Deployment Architecture

```text
[ Client Browser / AI Bot ]
             │
             ▼
   [ Cloudflare / CDN ]
   (SSL, DDoS, Edge Cache)
             │
     ┌───────┴───────┐
     ▼               ▼
[ Vercel SPA ]   [ Render / VPS ]
(Static Bundle)  (Express API / SSR Node)
                     │
             ┌───────┴───────┐
             ▼               ▼
     [ Supabase DB ]  [ Supabase S3 ]
     (PostgreSQL 16)  (Storage Buckets)
```

---

## 16. Vercel Frontend Configuration

For deploying the React SPA on Vercel:
- **Root Directory**: `client`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variables**:
  - `VITE_SUPABASE_URL`: `https://<project-ref>.supabase.co`
  - `VITE_SUPABASE_ANON_KEY`: `<anon-key>`

---

## 17. Render Backend Configuration

For deploying the Express server on Render:
- **Environment**: Node
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`
- **Environment Variables**: Configure from [.env.example](.env.example) in your hosting provider's secret store. Ensure `TRUST_PROXY=1` is set.

---

## 18. Supabase Configuration

1. **Database**: Managed PostgreSQL with Session Pooler on port `5432`.
2. **Authentication**: Enable Email OTP provider in Supabase Dashboard.
3. **Storage Buckets**: Run bucket bootstrap script:
   ```bash
   npm run storage:setup
   ```
   Buckets configured: `product-images`, `homepage-banners`, `instagram-media`, `customer-feedback`, `exchange-evidence`, `media-archive`.

---

## 19. Razorpay TEST / LIVE Separation

- **Development/Staging**: Use `rzp_test_*` credentials. Razorpay webhook secret must match `RAZORPAY_WEBHOOK_SECRET`.
- **Production**: Use `rzp_live_*` credentials.
- **Safety Guarantee**: In-process Razorpay stand-in issues real cryptographic HMAC signatures during unit testing (`test/razorpay-signature.test.js`) without triggering live banking APIs.

---

## 20. Troubleshooting Guide

- **Port 3000 In Use**: Set `PORT=3001` in `.env`.
- **Database Connection Refused**: Verify PostgreSQL is running or verify Supabase connection string and network access.
- **JWT_SECRET Startup Error**: Production refuses weak keys. Generate a strong key with `crypto.randomBytes(48).toString('hex')`.
- **Remote Database Opt-In Warning**: In development, connecting to remote databases requires `ALLOW_REMOTE_DATABASE=true`.

---

## 21. Security Guidelines

1. **Zero Secret Leaks**: Never prefix sensitive backend variables with `VITE_`.
2. **Service-Role Key Isolation**: The Supabase service-role key bypasses RLS and must only exist in backend server environments.
3. **Audit Trail**: Administrative actions (inventory adjustments, cancellations, manual discounts) are permanently recorded in the `audit_logs` table.

---

## 22. Backup and Restore Instructions

```bash
# Database backup via pg_dump
pg_dump -Fc "$DATABASE_URL" > vishrea_backup_$(date +%F).dump

# Database restore via pg_restore
pg_restore --clean --if-exists -d "$DATABASE_URL" vishrea_backup_YYYY-MM-DD.dump
```

---

## 23. Documentation Navigation

- Master Documentation Index: [docs/README.md](docs/README.md)
- Repository Maintenance Guide: [docs/maintenance/REPOSITORY_MAINTENANCE_GUIDE.md](docs/maintenance/REPOSITORY_MAINTENANCE_GUIDE.md)
- Supabase Authentication Architecture: [docs/architecture/SUPABASE_AUTH_ARCHITECTURE.md](docs/architecture/SUPABASE_AUTH_ARCHITECTURE.md)
- Complete UI & Interaction Audit: [docs/testing/COMPLETE_UI_VISUAL_QA_REPORT.md](docs/testing/COMPLETE_UI_VISUAL_QA_REPORT.md)
- Premium Pro SEO, AEO & GEO Report: [docs/seo/PREMIUM_PRO_SEO_AEO_GEO_REPORT.md](docs/seo/PREMIUM_PRO_SEO_AEO_GEO_REPORT.md)
