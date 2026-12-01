# OudGuide full code and website audit — 2 December 2026

## Outcome

The complete checked-out application was reviewed, including the Next.js website, APIs, permission helpers, domain service, both lead-store implementations, worker, publication data, tests and deployment configuration. The starting revision was `836b5065a33924931c95f7beb488ec8c998e80e5` on `main`. This was not a review limited to that commit's diff.

Verified defects were corrected and regression checks added. Several commercially important services were placeholders rather than working integrations. Those endpoints now fail safely and their forms explain availability; this change does **not** implement the missing services or make the whole business workflow production-ready.

The changes have not been manually deployed by this audit. The public website inspected during the audit still ran older code. The most recent production deployment observed in Vercel was created on 29 November 2026 at 19:07 UTC (30 November at 00:37 IST). Its record did not identify the current Git commit. Production environment metadata showed `NEXT_PUBLIC_SITE_URL`, `SESSION_SECRET` and `OUDGUIDE_ADMIN_KEY`, with no `DATABASE_URL`. Secret values were not retrieved.

## Verification results

| Check | Result |
| --- | --- |
| Frozen dependency installation | Passed with pnpm 11.25.0 |
| Unit, domain, policy, content and security tests | **460 passed; 0 failed; 107 suites** |
| Production build | Passed, including Next.js TypeScript validation |
| Built-application HTTP smoke checks | **812 passed** |
| Complete sitemap crawl against the production build | **741 of 741 URLs returned 200**, with matching canonical paths, no conflicting noindex tag, and parseable inline JSON-LD |
| Dependency audit | **0 reported advisories** across 134 locked dependencies, including optional and development packages |
| Offline reference-pack validation | Passed |
| Redirect registry | 575 configured redirects; no unpublished literal destinations remaining |
| Publication consistency | 375 reviewed records; 284 eligible for Arabic indexing; no duplicate slugs or missing related/child/edition targets/source IDs within the checks |
| Client dependency traversal | 41 client entry points, 52 reachable source modules; no runtime imports of database, session or raw seed modules |
| Referenced local assets | 22 public files checked; no missing referenced local article assets |
| Tracked secret-pattern scan | No apparent live provider keys, private keys or JWTs found; example configuration and the development-only fixture credential were identified |
| Diff whitespace validation | Passed |

The original suite passed all 419 tests before the audit, despite the defects below. The expanded suite and the new production smoke test cover boundaries those tests did not exercise.

### Measured homepage improvement

| Same local production-build measurement | HTML response bytes |
| --- | ---: |
| Starting repository revision | 5,407,833 |
| Patched revision | 178,521 |
| Reduction | **96.7%** |

The homepage and B2B landing passed the full reviewed article collection into a client component that displayed six cards. `homeArticlePreviews()` now sends six localized card summaries and canonical paths. The body content remains on the server. This measures response size, not a claimed 96.7% reduction in page-load time or a Core Web Vitals score. The layout was not redesigned.

### Live checks before deployment

- All four obsolete product destinations below returned HTTP 404 on the public site.
- `/en/request-quote/status` redirected to `/en/inquiries`, which also returned 404.
- The report-reading API returned public HTTP 200 without an operator session. Its observed response was empty; this does not establish a disclosure of actual reports.
- `/data/constructor` returned an empty 200; `/data/__proto__` returned a two-byte 200.
- The ordinary admin leads API correctly returned 401 before this patch. An encoded admin-page probe returned 404; no encoded-path bypass was demonstrated. Additional page and handler checks are defense in depth.
- The live browser reproduced saving a supplier in the directory and seeing an empty shortlist. The temporary audit selection was removed afterwards.
- The live browser reproduced changing language from the English directory and landing on the Arabic homepage.
- The live homepage showed 308 reviewed articles, compared with 375 in the repository.

English and Arabic desktop views were inspected at 1348 × 936. No broken loaded images or horizontal document overflow were observed there; Arabic used the correct language and RTL attributes. Observed console errors came from a browser extension, not an identified site-code exception.

Mobile visual testing and browser interaction with the patched local build were **not completed**: the local Chromium executable was absent, its download was blocked, and the available cloud browser did not expose documented viewport emulation. The local production HTTP checks and component/domain regressions passed. A staging mobile browser pass remains required.

## Security and privacy corrections

| ID | Priority | Verified defect | Result and implementation evidence |
| --- | --- | --- | --- |
| S01 | Critical if misconfigured | Buyer/supplier sessions fell back to a publicly known signing secret. | `packages/permissions/src/session-token.ts` requires a unique production secret of at least 32 bytes, rejects the published placeholder, and uses a random process-local development fallback. A session secret is present in Vercel; live exploitability of this condition was not established. |
| S02 | High | Buyer cookies were readable base64 JSON containing contacts and OTP state. | Authenticated AES-256-GCM encryption, distinct token purposes, expiry and size validation; legacy/forged cookies rejected. See `session-token.ts`, `inquiry-codec.ts`, `supplier-session.ts`, `lead-receipt-session.ts`. |
| S03 | High | Inquiry lookup consulted shared process memory before verifying ownership; JSON inquiry endpoints bypassed the owner check. | `loadInquiry()` now requires a valid owned cookie before reading memory; detail, candidates, verification and approval APIs use the owner-bound path. |
| S04 | High | A quick-lead receipt ID alone exposed the requirement and supplier quotes. | Encrypted receipt ownership cookies and page checks. An ID is a reference, not a credential. |
| S05 | High | Internal release handlers lacked the operator protection their comments claimed; protected server pages and several APIs relied on middleware alone. | Operator checks now execute within admin/internal handlers and before protected page data reads. Middleware also covers internal routes. Public report reads require an operator. |
| S06 | High | Operator cookies were reusable hashes with no server-enforced expiry. | HMAC tokens with issuance time, random nonce and eight-hour expiry; old hash cookies rejected. `packages/permissions/src/operator-session.ts`. |
| S07 | High | Supplier sessions survived suspension/password changes; the page and APIs used different checks. | Every supplier access validates current account/business status and credential version. The server page uses the same authoritative helper as its APIs. |
| S08 | High | Public membership requests could claim a payment was confirmed, and public business claims immediately granted ownership. | Public mutation endpoints are unavailable until trusted payment/ownership workflows exist. Production claim moderation also refuses fake persistence. |
| S09 | High | Operator assignment plus blanket consent released contacts to suppliers the buyer had not named. | Matching and contact permission are separate. Generic matches stay redacted; contact release additionally requires the exact selected supplier, consent, entitlement, valid state and expiry. `packages/db/src/lead-store.ts`. |
| S10 | High | PostgreSQL attached one buyer's contact to every assignment for a supplier. | Contacts are joined by the individual assignment's lead ID and filtered through disclosure policy. `packages/db/src/postgres-lead-store.ts`. |
| S11 | High | Concurrent assignments could exceed the recipient cap after checking a stale count. | Policy is rechecked under a PostgreSQL transaction and row lock; memory implementation also enforces the cap atomically. |
| S12 | High | Remote PostgreSQL connections disabled certificate verification; URL flags could override the TLS settings. | Verified remote TLS, exact local-host handling, removal of SSL override parameters, optional `DATABASE_SSL_CA`, corrected pool cleanup. |
| S13 | High, operational | Production forms issued successful receipts without durable persistence or real notification delivery; the mock worker logged OTPs/contact details and claimed dispatch. | Missing quick-lead storage returns 503. Detailed RFQ/dispatch remains blocked in production. The worker refuses mock production delivery and no longer logs OTPs or contacts. No real messages were sent during the audit. |
| S14 | Medium | Mutation endpoints lacked consistent cross-origin and body-size checks; null/array JSON could crash handlers. | Origin/Fetch-Metadata checks, public-host-aware origin validation, streamed 64 KiB body limits and object-only JSON parsing. Generic failures omit credentials and submitted PII. |
| S15 | Medium | Verification used predictable random numbers and unlimited/reusable codes. | Cryptographic OTPs/UUIDs, 15-minute verification lifetime, five attempts and one-use checks; per-instance login throttles and uniform authentication errors. Distributed enforcement remains required. |
| S16 | Medium | Closed/expired/declined leads continued exposing contact or accepting quotes. | Current consent, entitlement, state and expiry are rechecked during assignment, quote changes and contact projection. |
| S17 | Medium | Production without a database automatically seeded a public demo credential; a public business endpoint exposed fixtures. | Demo seeding is development-only; the public single-business API rejects demo records. |
| S18 | Medium | The legacy prototype HTTP server/API could run as an alternate insecure production surface. | Explicit production refusal; direct development server binds to loopback. Existing prototype tests remain development-only. |
| S19 | Medium | Assistant responses removed a few private fields but spread all others, including website contact paths and any future private properties. | Explicit discovery-field allowlist and regression coverage for unknown private fields. `apps/web/src/lib/sourcing-assistant.ts`. |
| S20 | Medium, conditional input | Inline JSON-LD used raw JSON serialization, permitting a literal script terminator in content. | Shared serialization escapes `<`; home and contact pages use it too. No existing public write-to-exploit path was established. |

The PostgreSQL tests exercise mocked query results and domain policy. No live database migration, certificate handshake or multi-connection transaction was tested against production because the application has no configured production database.

## Functional and navigation corrections

| ID | Defect | Correction |
| --- | --- | --- |
| F01 | Bookmark controls saved slugs while shortlist/comparison matched database IDs. | Shared slug-based state with legacy-ID compatibility and same-tab/cross-tab synchronization. |
| F02 | Comparison dialog lacked keyboard focus/Escape behavior. | Uses the existing Radix dialog while retaining its styling. |
| F03 | Language switching discarded the current page. | Preserves route, filters and fragment for ordinary navigation. |
| F04 | Directory query changes left stale filters/results; clearing retained the original material filter; repeated query keys could crash parsing. | Reapply route inputs, reset dependent geography fields, clear material filtering and normalize repeated values. |
| F05 | Quote flows dropped volume, custom material names, destinations and selected supplier when moving to the full RFQ. | Shared validated RFQ context, canonical conditional branches, preserved custom entries and published-supplier validation. |
| F06 | Quote forms disabled native validation or lacked required consent. | Restored required/email validation, sensible limits and appropriate input types/autocomplete. |
| F07 | Network errors left login permanently busy or presented failed queues as empty. | Retryable visible errors and final-state recovery in supplier/admin controls. |
| F08 | Rapid admin selections could show another lead's stale response; assignment UI excluded non-oud suppliers. | Latest-request guards and removal of the arbitrary material restriction. |
| F09 | Supplier price inputs rejected decimals; mobile grid spans could create extra columns. | Decimal steps and full-row spans. |
| F10 | Supplier logout used unsupported HTML `method="DELETE"`. | A real DELETE request clears the cookie before navigation; failure remains visible and retryable. |
| F11 | `/request-quote/status` redirected to a missing inquiries index. | Added a private, noindex receipt index listing only the current browser's owned records. Unknown/unowned detailed inquiries return 404. |
| F12 | Admin login accepted arbitrary return URLs and had an Arabic navigation loop. | Internal admin-only return paths and locale-aware fallback. |
| F13 | Reference upload accepted a file without uploading/submitting it. | Disabled the unsupported input and explicitly states that no file is sent. |
| F14 | Privacy/correction pages displayed a fabricated receipt from a query string; several other intake forms silently discarded data. | Removed fake success, added availability notices and the existing operator email fallback. Production form availability matches the guarded handlers. |
| F15 | Assistant gave paid members a hidden relevance bonus despite published neutral-ranking policy. | Removed the bonus; paid membership labels/contact availability remain distinct from relevance. |
| F16 | Profile-view API claimed an event was recorded without writing one. | Reports `tracked: false`; persistent analytics remains unimplemented. |

## Public URLs, SEO and performance

The homepage now links directly to real destinations. Existing published aliases receive permanent redirects:

| Old path after locale prefix | Canonical destination |
| --- | --- |
| `/products/dehn-al-oud` | `/products/oud-oil` |
| `/products/agarwood-chips` | `/products/oud-wood` |
| `/products/traditional-attars` | `/products/attars` |
| `/products/private-label` | `/products/private-label-perfumes` |
| `/brands` | `/directory/brands` |

Additional changes:

- The homepage/B2B preview uses bounded, localized card data and correct article paths, rather than serializing the full corpus or constructing `/guides/products/...` paths.
- The homepage's supplier explorer excludes development fixtures.
- Dataset lookup requires an own registry property; inherited object names now return 404.
- Dataset distributions use Schema.org `DataDownload`, `contentUrl` and `encodingFormat`.
- Article schema descriptions match the selected language and revised English edition.
- Arabic legacy alias lookup preserves the requested language.
- API/admin/receipt responses receive private/no-store and noindex treatment. Security headers constrain framing, embedded objects, base URLs and form destinations. This is a baseline policy, not a claim of a strict nonce-based script CSP.
- Locale normalization validates cookie values, follows the current language and uses permanent redirects for known bare paths.
- Toolchain metadata matches Node.js 24 CI/Vercel and the pinned pnpm version; environment variants are excluded from Git. CI has read-only repository permissions and runs the production smoke crawl after the build.

## Work still required before enabling all commercial flows

| Priority | Required work | Current safe behavior |
| --- | --- | --- |
| P0 | Configure PostgreSQL in production, apply migrations, test persistence across instances and failures. | Quick lead intake is unavailable without a database. No fake success receipt. |
| P0 | Implement durable RFQ inquiry/grant/release state, verified OTP delivery, a shared outbox, delivery receipts, revocation and retention processing. | Detailed RFQ and internal dispatch remain unavailable in production. Setting an environment flag alone does not implement these features. |
| P0 | Add durable named-supplier buyer approval for general matching. | Generic matches remain redacted. Only a specifically selected recipient can receive consented contacts. |
| P1 | Implement real payment/ownership verification and durable privacy/correction/partner/report queues. | Unimplemented mutations return unavailability; affected forms explain the existing contact alternative. |
| P1 | Add shared authentication/OTP throttling or platform firewall rules. | Current throttles are per instance; they are not a globally enforced rate limit. |
| P1 | Deploy the tested revision and run staging mobile/browser plus configured-service acceptance tests. | Git and the live deployment must not be treated as the same state. |
| P2 | Implement uploads and persistent analytics. | Upload selection is disabled; analytics does not claim to have recorded an event. |
| P2 | Add useful operational error classification without logging PII/secrets, and normalize oversized streaming-request status codes. | Failures remain safe; a few inner parser catches return 400 rather than 413 for oversized bodies without Content-Length. |
| P2 | Continue editorial and translation review. | Structural consistency is checked; this audit does not independently establish the factual accuracy of every source claim. |

**Session transition:** previous buyer, supplier and operator cookies are intentionally rejected. Operators/suppliers must sign in again. Old cookie-only inquiry state is not automatically migrated into a durable database. This must be considered when deploying the change; no central historical inquiry store was configured in the inspected deployment.

The detailed RFQ prototype also retains instance-local counters and cookie-restored state; those are not sufficient for production revocation or release-cap guarantees. Keep its production gate until the durable workflow is complete. No production database, authentication secret, payment configuration or messaging service was changed by this audit.

## Reproduce the checks

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm validate:pack
pnpm --filter @oudguide/web build
pnpm test:smoke --crawl
pnpm audit --json
git diff --check
```

New regression suites are `tests/security-audit.test.ts`, `tests/functional-audit.test.ts`, `tests/platform-audit.test.ts`, `tests/seo-audit.test.ts` and `tests/assistant-privacy-audit.test.ts`. `scripts/smoke-production.mjs` tests the actual built Next.js application, including middleware, rather than only the legacy HTTP test harness. It uses fresh test credentials, does not connect to production storage, and sends no notifications or payments.

## Primary technical references checked

- [Next.js JSON-LD guidance](https://nextjs.org/docs/app/guides/json-ld): escaping content embedded in inline structured-data scripts.
- [Schema.org DataDownload](https://schema.org/DataDownload) and [Google dataset structured-data documentation](https://developers.google.com/search/docs/appearance/structured-data/dataset): dataset distribution properties.
- [node-postgres SSL documentation](https://node-postgres.com/features/ssl): TLS options and connection-string overrides.
- [Next.js November 2026 security release](https://nextjs.org/blog/november-2026-security-release): the pinned Next.js 15.5.29 includes the cited maintenance security fixes. The dependency audit result is not proof that application vulnerabilities cannot exist.

This is a broad code review with measured regression coverage and separate live observations. It is not a guarantee that every possible defect or attack has been eliminated.
