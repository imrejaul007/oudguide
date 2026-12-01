# OudGuide.com — Deployment & Operations Guide

## 1. Prerequisites
- Node.js >= 22.6 (CI and the current Vercel project use Node.js 24)
- pnpm 11.25.0, pinned in `package.json`
- PostgreSQL 15+ (optional for local dev if using embedded engine)

## 2. Local Setup
```sh
# Install workspace dependencies
pnpm install

# Build all packages
pnpm build

# Run database migrations
pnpm db:migrate

# Seed reference data (772 routes, 249 countries, 67 RFQ fields)
pnpm db:seed

# Run automated test suite
pnpm test

# Start local development server
pnpm dev
```

## 3. Environment Configuration
Use `.env.example` as the list of supported settings. Next.js reads local app settings from `apps/web/.env.local`; supply `DATABASE_URL` to the migration/seed scripts through their process environment. Keep environment files out of Git.

For production, configure `NEXT_PUBLIC_SITE_URL`, a unique random `SESSION_SECRET` of at least 32 bytes, and a strong `OUDGUIDE_ADMIN_KEY` in the deployment environment. Configure `DATABASE_URL` and apply the database migrations before enabling quick quote intake. Remote PostgreSQL connections verify TLS certificates; use `DATABASE_SSL_CA` when the database requires a private CA.

The example development secret is deliberately rejected in production. Without a configured development secret, sessions use a random process-local key and will not survive a process restart. Do not reuse development values for production.

## 4. Production Rollout & Gating
Production release requires resolving the 20 decisions documented in `docs/DECISIONS.md`. Sensitive features (live credit card charging, automated phone outreach, third-party public uploads) fail closed if production credentials or legal approvals are missing.

The [December 2026 audit](audits/2026-12-02-full-audit.md) records the verified implementation limits:

- Quick quotes require durable PostgreSQL storage and valid session configuration.
- Detailed RFQ intake and internal dispatch remain disabled in production until durable inquiry/grant state, OTP delivery and a real notification outbox are implemented. Setting `MAIL_DRIVER` alone does not implement a transport.
- Generic matched suppliers receive redacted requirements. Buyer contacts are available only to the exact supplier the buyer selected, subject to consent, entitlement, expiry and state checks. A durable named-recipient approval flow is still required for general matching.
- Membership payments, ownership claims, privacy/correction/partner/report intake, and file uploads require their respective durable, verified workflows. Placeholder success responses have been removed.
- Login rate limits are per instance; add shared rate limiting or an appropriate platform firewall policy before a public campaign.

Existing buyer, supplier and operator cookies from the previous token format are rejected. Suppliers and operators must sign in again. Old cookie-only inquiry records are not migrated into a central database by this change.

## 5. Release verification

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm validate:pack
pnpm build
pnpm test:smoke --crawl
```

The smoke test starts the built Next.js application with isolated test credentials and no database. It verifies public pages, every sitemap URL, canonical URLs, JSON-LD parsing, authentication, request boundaries, logout and honest unavailability responses. It does not contact production databases, send messages or process payments. A separate staging run against configured services is required before enabling those workflows.
