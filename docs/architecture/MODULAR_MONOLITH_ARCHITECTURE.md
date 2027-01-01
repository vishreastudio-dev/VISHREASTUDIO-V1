# VISHREA STUDIO — Modular Monolith Architecture Blueprint

**Date:** 2026-12-31  
**Architecture Style:** Unified Single-Service Client + Server Modular Monolith  
**Stack:** React 19 + Vite + React Router (`vishrea-react/`) · Node.js + Express + native `pg` (`server.js`, `api/`, `lib/`) · PostgreSQL (Supabase) · Razorpay · Resend

---

## 1. Current Verified Production Layout

The repository already operates as a **single deployable modular monolith** serving both the Express REST API and the built React SPA (`vishrea-react/dist/`) from one Node.js process (`server.js`):

```text
VISHREA-STUDIO-main - Copy/
├── server.js                      # Composition root: middleware, API mounts, static SPA, SSR SEO, background jobs
├── package.json                   # Root scripts: start, dev, build, lint, migrate, test, test:unit
├── api/                           # HTTP handlers (23 customer routes + 9 admin/webhook routes)
│   ├── auth.js                    # Express router (/api/auth/*)
│   ├── upload.js                  # Express router (/api/upload/*)
│   ├── webhooks/razorpay.js       # Raw-body webhook router (/api/webhooks/*)
│   ├── admin/                     # Admin domain endpoints (ops, carousel, ai-studio, orders, products, etc.)
│   └── *.js                       # Domain handlers mounted via server.js API_MODULES table
├── lib/                           # Domain services, PostgreSQL repositories, integrations, middleware (40 files)
├── migrations/                    # 30 sequential, immutable SQL migrations (001_initial.sql .. 030_supabase_auth_integration.sql)
├── scripts/                       # Migration runner, precompress, media migration, load test, webhook selftest
├── shared/                        # Framework-independent modules (0 React / browser / Node-only deps)
│   ├── config/
│   │   ├── site.js                # Canonical SITE facts & absoluteUrl()
│   │   └── heroCarousel.js        # Carousel schema, fonts, limits, validators
│   ├── content/
│   │   ├── policies.js            # Canonical legal policy definitions (5 slugs)
│   │   ├── categories.js          # Category SEO copy & complementary mappings
│   │   ├── faqs.js                # Shared FAQ copy (rendered + FAQPage schema)
│   │   └── pages.js               # Route metadata registry (client + SSR SEO)
│   └── seo/
│       ├── productCopy.js         # Product title/description/FAQ builders
│       └── schema.js              # Schema.org JSON-LD builders
├── test/                          # 26 Node built-in test suites (unit + integration)
├── vishrea-react/                 # React 19 + Vite SPA
│   ├── public/assets/             # Static editorial images, drone video, cutout portrait
│   ├── src/components/            # Shared UI, icons (NavIcons), illustrations (Illustrations), Layout, home/
│   ├── src/pages/                 # Route views (Home, Catalogue, ProductDetail, Cart, Checkout, Membership, etc.)
│   ├── src/context/StoreContext.jsx
│   ├── src/content/               # categories.js, faqs.js (policies.js moved to shared/content/)
│   ├── src/lib/                   # api.js, payments.js, colourEngine.js, faceDetection.js, seo schema
│   └── src/styles/editorial.css   # Editorial design system tokens & component overrides
└── docs/                          # Architecture, production, and QA documentation
```

---

## 2. Target Modular Monolith Structure (Incremental Migration Goal)

```text
VISHREA-STUDIO/
├── client/                        # (Currently: vishrea-react/)
│   ├── public/
│   └── src/
│       ├── app/                   # router/, providers/, layouts/
│       ├── modules/               # auth, catalogue, products, cart, checkout, membership, wardrobe, gifting, orders, account, admin
│       ├── components/            # ui/, layout/, shared/
│       ├── hooks/
│       ├── services/
│       ├── lib/
│       ├── styles/
│       └── main.jsx
├── server/                        # (Currently: server.js + api/ + lib/)
│   └── src/
│       ├── app.js                 # createApp() factory
│       ├── server.js              # HTTP listener + graceful shutdown
│       ├── config/                # lib/config.js, lib/log.js
│       ├── database/              # lib/db.js (native pg Pool + transactions)
│       ├── middleware/            # lib/http.js, lib/rate-limit.js, auth guards
│       ├── integrations/          # razorpay/, resend/ (notify.js), supabase/ (storage.js, supabase.js)
│       ├── jobs/                  # Advisory-locked 60s background job runner
│       └── modules/               # Feature modules: routes -> controller -> service -> repository -> validation -> policy
├── database/                      # (Currently: migrations/ + scripts/seed-demo.sql)
│   ├── migrations/                # Preserve exact 001..030 filenames & ordering
│   └── seeds/
├── tests/                         # (Currently: test/*.test.js)
├── scripts/
└── docs/
```

---

## 3. Domain Module Responsibilities & Existing File Mapping

| Domain Module | Current HTTP Entry (`api/`) | Current Service / Data (`lib/`) | Client Routes / Pages (`vishrea-react/src/pages/`) |
|---|---|---|---|
| **Auth & Users** | `api/auth.js`, `api/account.js` | `lib/auth.js`, `lib/admins.js`, `lib/supabase.js` | `Login.jsx`, `Account.jsx` |
| **Catalogue & Search** | `api/catalogue.js`, `api/search.js`, `api/product.js` | `lib/catalogue.js`, `lib/search.js`, `lib/public-cache.js` | `Catalogue.jsx`, `ProductDetail.jsx` |
| **Cart & Checkout** | `api/cart.js`, `api/checkout.js`, `api/offers.js` | `lib/cart.js`, `lib/bag.js`, `lib/pricing.js`, `lib/inventory.js` | `Cart.jsx`, `Checkout.jsx` |
| **Payments & Webhooks** | `api/payment-config.js`, `api/payment-verify.js`, `api/webhooks/razorpay.js` | `lib/payments.js`, `lib/razorpay.js`, `lib/billing.js`, `lib/local-pay.js` | `Checkout.jsx`, `Membership.jsx`, `Gifting.jsx` |
| **Membership & Credits** | `api/membership.js`, `api/referrals.js` | `lib/membership.js`, `lib/credits.js`, `lib/rewards.js`, `lib/referrals.js` | `Membership.jsx`, `Account.jsx` |
| **Wardrobe & Size Profiles** | `api/wardrobe.js`, `api/size-profiles.js` | `lib/size-profiles.js`, `lib/bag.js` | `Wardrobe.jsx`, `Account.jsx` |
| **Gifting** | `api/gifting.js` | `lib/gifts.js` | `Gifting.jsx`, `GiftRedeem.jsx` |
| **Orders & Exchanges** | `api/orders.js`, `api/exchange.js` | `lib/couriers.js`, `lib/inventory.js`, `lib/id-generator.js` | `Orders.jsx`, `OrderDetail.jsx` |
| **Colour & Style** | `api/colour-review.js`, `api/style-assistant.js` | `lib/ai.js` | `SkinToneAnalysis.jsx`, `StyleAssistant.jsx` |
| **Admin Operations** | `api/admin/*.js`, `api/homepage-carousel.js` | `lib/products-admin.js`, `lib/settings-admin.js`, `lib/carousel.js`, `lib/audit.js` | `Admin.jsx`, `AdminExtras.jsx`, `AdminHomepage.jsx` |
| **Content & SEO** | `api/content.js`, `api/legal.js`, `api/upload.js` | `lib/seo.js`, `lib/storage.js`, `lib/uploads.js`, `lib/media-references.js` | `Home.jsx`, `Contact.jsx`, `Legal.jsx`, `NotFound.jsx` |

---

## 4. Dependency Direction Rules

```text
Client (React 19)
   └── HTTPS / JSON + HttpOnly cookies ──► Server (Express)
                                              ├── Routes (HTTP method, auth guard, rate limit)
                                              ├── Controllers (parse/validate input, map errors)
                                              ├── Services (business rules, transactions, orchestration)
                                              ├── Repositories (parameterized native pg SQL)
                                              └── Integrations (Razorpay, Resend, Supabase Storage/Auth)
```

1. **No direct cross-module repository imports.** Modules collaborate through exported service interfaces.
2. **Database queries remain parameterized** via `pg` Pool (`lib/db.js`). No ORM introduced.
3. **Migrations remain immutable & ordered** (`001_initial.sql` through `030_supabase_auth_integration.sql`).

---

## 5. Request Lifecycle & Background Jobs

1. **Global Middleware:** `requestId` → `securityHeaders` → `httpsRedirect` → `cors` (allowlist) → `cookieParser` → global `/api` rate limiter.
2. **Raw-Body Webhook Bypass:** `/api/webhooks` (Razorpay) mounts **before** `express.json()` so HMAC-SHA256 signature verification runs against exact raw bytes.
3. **Auth Context:** `originGuard` → `auth.extractUser(req)` attaches `req.user` for `/api/*`.
4. **Domain Routing:** `mountModule()` enforces allowed HTTP methods, `public`/`auth`/`admin` access policies, and per-user rate limits.
5. **Static & Precompressed Assets:** `/uploads` gated by `isServableUpload()` with sandboxing CSP; `/assets/:file` serves precompressed `.br` / `.gz` artifacts (`immutable`).
6. **SPA + Server SEO:** Catch-all `*` injects `pageMeta(req)` structured data and HTTP status codes into `vishrea-react/dist/index.html`.
7. **Background Jobs (`startBackgroundJobs()`):** Single-instance execution guarded by PostgreSQL session advisory lock (`JOBS_LOCK_KEY = 704_210_021`), running every 60s: `sweepExpiredOrders`, `reconcilePayments`, `runMembershipLifecycle`, `runBillingJobs`, `expireBagShipments`, `cleanOrphanUploads`.

---

## 6. Deployment Architecture

- **Single unified Node.js service** (`npm start` → `node server.js`).
- **Build step:** `npm run build` compiles `vishrea-react/` into `vishrea-react/dist/` and generates `.br`/`.gz` copies via `scripts/precompress.js`.
- **Health endpoint:** `GET /api/health` checks database reachability (returns `200`/`503`); exposes pool/process metrics only outside production or to admins.
