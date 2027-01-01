# VISHREA STUDIO — Module Dependency Map

**Date:** 2026-12-31  
**Status:** Verified — **0 backend runtime imports** from `vishrea-react/src/`.

## 1. Shared Layer (`shared/`) — Zero Framework Dependencies

All 8 modules are pure ES modules with zero React, browser-only, or Node-only dependencies:

| Canonical File | Exports | Frontend Shim | Backend Consumers |
|---|---|---|---|
| `shared/config/site.js` | `SITE`, `absoluteUrl` | `vishrea-react/src/site.config.js` | `lib/seo.js`, `shared/content/*`, `shared/seo/*` |
| `shared/config/heroCarousel.js` | `HERO_BREAKPOINTS`, `HERO_FONTS`, `TEXT_LIMITS`, `MAX_SLIDES`, `IMAGE_RULES`, validators | `vishrea-react/src/lib/heroCarousel.js` | `lib/carousel.js`, `lib/seo.js` |
| `shared/content/policies.js` | `POLICIES` (5 slugs) | *(removed; imported directly)* | `api/legal.js`, `api/style-assistant.js`, `scripts/migrate.js`, `shared/content/pages.js` |
| `shared/content/categories.js` | `CATEGORY_COPY`, `categoryHeading`, `categoryIntro`, `categoryShortTail`, `complementaryCategories` | `vishrea-react/src/content/categories.js` | `api/product.js`, `lib/seo.js` |
| `shared/content/faqs.js` | `HOME_LOCAL_FAQS`, `MEMBERSHIP_FAQS`, `SKIN_TONE_FAQS`, `HELP_FAQS` | `vishrea-react/src/content/faqs.js` | `lib/seo.js` |
| `shared/content/pages.js` | `SITE_URL`, `BRAND_NAME`, `PAGES`, `LEGAL_PAGES`, `PRIVATE_PATHS` | `vishrea-react/src/lib/pages.js` | `lib/seo.js` |
| `shared/seo/productCopy.js` | `priceText`, `describeProduct`, `measurementText`, `productTitle`, `productMetaDescription`, `productFaqs` | `vishrea-react/src/lib/productCopy.js` | `lib/seo.js` |
| `shared/seo/schema.js` | `organizationSchema`, `websiteSchema`, `breadcrumbSchema`, `faqSchema`, `productSchema`, `itemListSchema`, `webPageSchema`, `graph`, `jsonLdString` | `vishrea-react/src/lib/schema.js` | `lib/seo.js` |

## 2. Allowed Dependency Direction

```text
vishrea-react/src/*  ──►  shared/*  ◄──  api/*, lib/*, scripts/*, server.js
                                               │
                                               ▼
                                    PostgreSQL (native pg)
                                    Razorpay · Resend · Supabase
```

- `shared/*` **never** imports from `vishrea-react/`, `api/`, `lib/`, or `server.js`.
- `api/*` and `lib/*` **never** import from `vishrea-react/src/`.
- `vishrea-react/src/*` **never** imports from `api/`, `lib/`, or `server.js`.
- Note: `scripts/precompress.js`, `scripts/generate-sitemap.js`, and `server.js` reference `vishrea-react/dist/` (build artifact output) — not frontend source code.
