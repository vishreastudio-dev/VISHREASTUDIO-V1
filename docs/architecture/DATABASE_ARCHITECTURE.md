# VISHREA STUDIO — Database Architecture

**Engine:** PostgreSQL (Supabase hosted) accessed via native `pg` Pool (`lib/db.js`).  
**ORM:** None (intentional — all queries are parameterized SQL).

## 1. Migrations (`migrations/`)

- **30 sequential, immutable SQL files**: `001_initial.sql` through `030_supabase_auth_integration.sql`.
- Executed via `npm run migrate` (`scripts/migrate.js`), tracked inside `_schema_migrations`.
- Legal policy defaults are seeded idempotently from `shared/content/policies.js` (`ON CONFLICT (slug) DO NOTHING`) — **zero dependency on `vishrea-react/src/`**.
- Never rename, reorder, or regenerate already-applied migrations.

## 2. Core Table Domains

- **Identity & Access:** `users`, `profiles`, `sessions`, `otp_codes`, `admin_roles`
- **Catalogue & Media:** `categories`, `products`, `product_variants`, `media_objects`, `homepage_carousel_slides`, `homepage_carousel_settings`
- **Commerce & Fulfilment:** `carts`, `cart_items`, `orders`, `order_items`, `invoices`, `exchanges`, `couriers`, `offers`
- **Membership & Rewards:** `memberships`, `membership_credits`, `credit_ledger`, `membership_payments`, `membership_billing_events`, `rewards`, `referrals`, `gift_enquiries`, `gifts`
- **Personalization & Ops:** `size_profiles`, `colour_profiles`, `wardrobe_items`, `audit_logs`, `settings`, `legal_pages`

## 3. Concurrency & Integrity Patterns

- **Advisory lock for background jobs:** Single-instance execution via `pg_try_advisory_lock(704210021)` in `server.js`.
- **Transactional boundaries:** Inventory holds, order finalization, credit consumption (FIFO), and webhook updates execute inside explicit `BEGIN`/`COMMIT`/`ROLLBACK` transactions.
- **Row-Level Security (RLS):** Enabled across tables via `020_rls_all_tables.sql`.
- **Production safeguard:** `assertNotProductionTarget()` guards server startup and scripts against accidental production targeting.
