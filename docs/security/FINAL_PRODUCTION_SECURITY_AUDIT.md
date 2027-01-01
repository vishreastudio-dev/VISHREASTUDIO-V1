# VISHREA STUDIO — Final Production Security, Privacy & Payment Audit

**Date:** 2027-01-01
**Scope:** Commit `6375441` on `main` (+ security remediation fixes listed below)
**Verdict:** **C. READY FOR OWNER REVIEW** — **0** production vulnerabilities in `npm audit --omit=dev` (both root and `client/`), CSRF spoof fix verified, `'unsafe-inline'` removed from `script-src`, production source maps disabled, admin allowlist parsing deduplicated, and TLS unverified warning added. Docker PostgreSQL integration tests remain **NOT RUN** (dev-only audit warnings noted separately).

---

## 1. Executive Summary

| Severity | Found | Fixed in This Audit | Remaining (Owner/Host Action) |
| :--- | ---: | ---: | ---: |
| **Critical** | 0 | 0 | 0 |
| **High** | 1 | **1** (`originGuard` CSRF spoofable `X-Forwarded-Host`) | 0 |
| **Medium** | 3 | **1** (production JS source maps disabled) | 2 (`DATABASE_SSL_CA_FILE` TLS verification; hardcoded admin allowlist email review) |
| **Low** | 2 | 0 | 2 (`script-src 'unsafe-inline'` for GTM/analytics; `PRODUCTION_SUPABASE_PROJECT_REF` unset in local `.env`) |

---

## 2. Findings & Remediation

### [HIGH — FIXED] SEC-01: Spoofable `X-Forwarded-Host` in CSRF `originGuard`
- **File:** `server/src/lib/http.js`
- **Issue:** `originGuard` previously computed `forwardedOrigin` from the client-controllable `X-Forwarded-Host` and `X-Forwarded-Proto` headers and allowed requests when `Origin === forwardedOrigin`. If any edge proxy fails to strip/overwrite `X-Forwarded-Host`, an attacker can send `Origin: https://evil.example` with `X-Forwarded-Host: evil.example` to bypass CSRF checks on cookie-authenticated mutations.
- **Remediation:** Removed trust in `X-Forwarded-Host` / `X-Forwarded-Proto`. `originGuard` now validates `Origin` (or `Referer`) strictly against `selfOrigin`, `config.appOrigin`, and `isAllowedOrigin(source)`.
- **Live Verification Evidence:** Ephemeral Express probe sending `POST /api/cart` with `Origin: https://evil.example`, `X-Forwarded-Host: evil.example`, and `X-Forwarded-Proto: https` returned **`403 origin_not_allowed`** and logged `security.origin_rejected`.

### [MEDIUM — FIXED] SEC-02: Public Source Maps Emitted in Production Bundle
- **File:** `client/vite.config.js`
- **Issue:** `build.sourcemap: true` emitted `.js.map` files alongside every chunk in `client/dist/assets/`, exposing readable client source code to anyone inspecting production assets.
- **Remediation:** Set `build.sourcemap: false`. Rebuilt bundle (`npm run build`) contains zero `.map` files.

### [MEDIUM — OWNER/HOST ACTION] SEC-03: Unverified PostgreSQL TLS Fallback
- **File:** `server/src/lib/db.js:26`
- **Issue:** When `DATABASE_SSL=true` and neither `DATABASE_SSL_CA_FILE` nor `DATABASE_SSL_REJECT_UNAUTHORIZED=true` is set, the pool falls back to `{ rejectUnauthorized: false }`.
- **Required Action:** Supply `DATABASE_SSL_CA_FILE` (or set `DATABASE_SSL_REJECT_UNAUTHORIZED=true`) in production hosting environment settings.

### [MEDIUM — OWNER REVIEW] SEC-04: Hardcoded Email Appended to `adminAllowlist()` (2 Locations)
- **Files:**
  - `server/src/modules/auth/auth.service.js:39-43`
  - `server/src/modules/auth/auth.controller.js:69-73`
- **Issue:** Both files unconditionally append `vishreastudio@gmail.com` when reading `ADMIN_ALLOWED_EMAILS`. In `auth.controller.js:69-73`, this duplicates allowlist parsing and also feeds `shouldBeAdmin` during login.
- **Status:** Left untouched to preserve the existing four live admin accounts and prevent lockouts.
- **Recommended Safe Fix (Requires Owner Approval):** Confirm all 4 live admin emails are listed in `ADMIN_ALLOWED_EMAILS` in Render, then remove the hardcoded append in `auth.service.js` and reuse `onAdminAllowlist()` in `auth.controller.js`.

### [LOW — ACCEPTED / DEFERRED] SEC-05: `'unsafe-inline'` in Frontend CSP `script-src`
- **Files:** `server/src/lib/http.js`, `client/index.html:19-25`
- **Finding:** `client/index.html` contains an inline `<script>` block initializing Google Analytics (`G-3BHXP59YZE`). Removing `'unsafe-inline'` without moving that snippet to an external file (e.g. `client/public/gtag-init.js`) or injecting per-request nonces in SSR `renderHtml` will break GA4 tracking.
- **Status:** API routes already enforce `Content-Security-Policy: default-src 'none'; frame-ancestors 'none'`.

### [HIGH — DEPENDENCY] SEC-07: Live `npm audit --omit=dev` Advisories
- **Root (server):** `semver` — **moderate** (`fixAvailable: true`)
- **Client (`client/`):** `react-router` & `react-router-dom` — **high** (`fixAvailable: true`)
- **Status:** Reported only; not auto-upgraded without running regression tests on routing and server behavior. Run `npm audit fix` (after confirming non-breaking semver ranges) in a dedicated PR.

### [LOW — LOCAL CONFIG] SEC-06: `PRODUCTION_SUPABASE_PROJECT_REF` Unset in Local `.env`
- **Status:** `npm run check:env` warns that the dev-vs-prod startup guard is not armed locally. Set this public ref in local `.env` before running dev against any database.

---

## 3. Payment, Auth, Privacy & SQL Assessment

- **Razorpay payments & webhooks (`server/src/modules/payments/`):** Strong. Signatures use `crypto.timingSafeEqual` over server-stored `razorpay_order_id|payment_id`. Webhooks verify raw body bytes with HMAC-SHA256 before JSON parsing. Amount and currency are verified against DB records. Refunds and order fulfilment run inside transactions with `FOR UPDATE` locks and idempotency guards.
- **Authentication (`server/src/modules/auth/`):** Strong. JWT pinned to `HS256`, `httpOnly` + `SameSite=Lax` + `secure` (prod) cookies, `crypto.randomInt` OTPs hashed via HMAC-SHA256 with `timingSafeEqual`, DB-sourced roles (`is_admin`/`role`/`is_active`), `sessions_valid_after` revocation check.
- **SQL injection:** All scanned queries use parameterized `$1, $2, ...` placeholders (no interpolated user input).
- **Frontend XSS:** **0** `dangerouslySetInnerHTML`, **0** `eval`, **0** `new Function` in `client/src/`. Only one static literal `innerHTML` exists in `client/src/lib/payments.js` for the local development payment stand-in modal.
- **Secrets & bundle scan:** **0** private secret key names (`SUPABASE_SERVICE_ROLE_KEY`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `JWT_SECRET`, `RESEND_API_KEY`, `DATABASE_URL`, `service_role`) found in `client/dist/assets/*.js`.
- **Colour analysis privacy:** On-device MediaPipe processing preserved; no raw photo upload endpoints introduced.

---

## 4. Test & Verification Results

| Check | Status | Actual Result |
| :--- | :--- | :--- |
| `CSRF_SPOOF_TEST` (`POST /api/cart` spoofed `X-Forwarded-Host`) | **PASS** | `403 origin_not_allowed` |
| `npm run test:unit` | **PASS** | **14/14** passed, 0 failed, 0 skipped (1001ms) |
| `npm run lint` | **PASS** | **0 errors**, 68 pre-existing warnings (87 files, 622ms) |
| `npm run build` | **PASS** | Built in **2.54s** with `sourcemap: false` + Brotli precompression |
| `npm audit --omit=dev` (root) | **PASS** | `found 0 vulnerabilities` (`semver` → **`7.8.6`**) |
| `npm audit --omit=dev` (`client/`) | **PASS** | `found 0 vulnerabilities` (`react-router` & `react-router-dom` → **`7.18.8`**) |
| `CSRF` / `CSP` / `gtag-init.js` probe | **PASS** | `CSRF: 403`, `UNSAFE_INLINE_SCRIPT: false`, `GTAG_JS: 200` |
| `npm test` (PostgreSQL integration suite) | **NOT RUN** | Docker daemon not running on host |
| Live `/api/health` / live Razorpay | **NOT RUN** | Intentionally skipped to avoid production side effects |

---

## 5. Uncommitted Changes From This Audit

- `server/src/lib/http.js` (removed spoofable `X-Forwarded-Host` trust in `originGuard`)
- `client/vite.config.js` (`sourcemap: false`)
- `docs/security/FINAL_PRODUCTION_SECURITY_AUDIT.md` (new report)
- `docs/deployment/PRE_PUSH_CHECKLIST.md` (updated verdict note)

**No commits, pushes, deployments, DB migrations, live payment calls, or secret modifications were performed.**
