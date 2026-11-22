# CraftFlow — System Architecture

| Field | Details |
|---|---|
| Project | CraftFlow |
| Document ID | CF-DOC-005 |
| Version | 0.1 |
| Status | Proposed architecture — pending business and technical review |
| Last updated | 2026-11-22 |
| Related documents | [01-project-charter.md](01-project-charter.md), [02-srs.md](02-srs.md), [03-user-roles.md](03-user-roles.md), [04-user-workflows.md](04-user-workflows.md) |

> **Architecture intent:** This document proposes a practical architecture for the CraftFlow MVP using the project owner's selected stack. It is not a finalized deployment design or database schema. Provider names, hosting, storage, operational limits, and unresolved business policies must be confirmed before production deployment.

## 1. Architecture Summary

CraftFlow should begin as a **modular monolith**: one Node.js/Express API application, one PostgreSQL database, and clearly separated backend business modules. The customer web client and Android client call the same versioned API. The Admin experience is a protected area of the React web application for the MVP.

This architecture avoids premature microservices, keeps business rules in one place, and is suitable for a small team developing and maintaining the first release. Modules should have clear boundaries so that a high-volume or independently deployable component can be extracted later if evidence justifies it.

### 1.1 Selected Technology Stack

| Layer | Technology | Responsibility |
|---|---|---|
| Customer web | React + TypeScript | Catalogue, configurator, quotation, orders, payment, account, production tracking |
| Admin web | React + TypeScript, protected routes in same web app | Catalogue/admin operations, quotation/order processing, production updates, payment view, analytics |
| Customer mobile | React Native + Expo | Android customer workflows; added after web MVP |
| API/backend | Node.js + Express + TypeScript | Authentication, authorization, validation, business rules, integrations |
| Database | PostgreSQL | Persistent transactional business data |
| ORM | Prisma | Typed database access, migrations, transaction support |
| API contract | REST/JSON, versioned `/api/v1` | Shared web/mobile contract |
| File storage | Private object storage (provider TBD) | Customer artwork and reference files |
| Payments | Card provider + Koko (integration details TBD) | Checkout, verification, payment events |
| Identity | Email/password + Google sign-in | Customer authentication; Admin MFA |
| Notifications | In-app records, email provider, Android push provider (TBD) | Customer and operational notifications |

## 2. Architecture Goals

1. Keep pricing, access control, quotation, order, payment, and production rules on the backend.
2. Ensure web and Android use the same API and business logic.
3. Protect customer data and uploaded artwork through ownership checks and private storage.
4. Preserve commercial history through immutable quotation versions and order snapshots.
5. Handle provider payment events safely, including retries and duplicate callbacks.
6. Keep the MVP simple enough for a small team to develop and operate.
7. Allow new Admin roles, product types, pricing models, and mobile features to be added without rewriting the system.

## 3. Architecture Style and System Context

### 3.1 Proposed Style

- **Modular monolith backend:** one deployable Express application divided into domain modules.
- **REST API:** JSON requests/responses under `/api/v1`.
- **Relational database:** PostgreSQL with Prisma migrations and constraints.
- **External integrations behind adapters:** payment, Google identity, file storage, email, and push providers are accessed through internal interfaces.
- **Shared API clients:** web and mobile call the same API; no client duplicates authoritative business logic.

### 3.2 System Context Diagram

```mermaid
flowchart LR
    C[Customer] --> WEB[React Web App]
    C --> MOB[React Native Expo Android]
    A[Administrator] --> WEB
    WEB --> API[CraftFlow Express API]
    MOB --> API
    API --> DB[(PostgreSQL)]
    API --> FILES[Private Object Storage]
    API <--> GOOGLE[Google Identity]
    API <--> CARD[Card Payment Provider]
    API <--> KOKO[Koko Payment Service]
    API --> EMAIL[Email Provider]
    API --> PUSH[Android Push Provider]
```

The diagram shows logical integrations, not selected vendors or final network topology.

## 4. Logical Backend Structure

### 4.1 Proposed Backend Modules

| Module | Responsibilities | Owns/coordinates |
|---|---|---|
| Identity & Access | Registration, login, Google verification, sessions, Admin MFA, authorization | User identity and access policy |
| Customer | Customer profile and account state | Profile and account lifecycle |
| Catalogue | Categories, offerings, publication state, offering type, order route | Public catalogue data |
| Configuration | Customization fields, allowed values, validation, configuration snapshots | Offering configuration rules |
| Pricing | Fixed/quantity-tier/add-on calculations, price breakdown, currency/rounding policy | Server-side price calculations |
| Files/Assets | Upload authorization, metadata, validation, private download access | File metadata and storage adapter |
| Quotations | Quote requests, versions, issue/expiry, customer response | Quotation lifecycle |
| Orders | Direct order creation, quote conversion, review/approval/rejection, cancellation | Order lifecycle and snapshots |
| Payments | Payment attempts, provider adapters, webhook verification, balance calculations, reconciliation | Payment lifecycle |
| Production | Production status transitions and history | Production lifecycle |
| Notifications | In-app notification records, email and push dispatch | Notification lifecycle |
| Analytics | Aggregated operational counts and basic finance summaries | Read-only reporting queries |
| Audit | Important actor/action/record/time events | Audit history |

### 4.2 Module Boundary Rules

- HTTP routes/controllers should handle transport concerns and call application services; business rules must not live only in route handlers.
- Modules should not directly mutate another module's tables without going through its service/application boundary.
- Prisma access should be isolated behind module-level repositories or service functions; do not expose Prisma types throughout the React clients.
- External provider SDKs should be wrapped by adapters so the business domain does not depend on one vendor's response format.
- Use database transactions for multi-record operations that must commit together, such as order creation with its snapshot, accepted quote conversion, and verified payment balance updates.
- Avoid microservices, message brokers, Kubernetes, and distributed transactions in the MVP unless a demonstrated requirement justifies them.

## 5. Client Architecture

### 5.1 React Web Application

Recommended high-level areas:

```text
web/
  src/
    app/                 # router, providers, app configuration
    features/
      auth/
      catalogue/
      configurator/
      quotations/
      orders/
      payments/
      production-tracking/
      profile/
      admin/
    components/          # shared UI components
    lib/                 # API client, validation helpers, utilities
    types/               # API-facing types
```

This is a conceptual organization; adapt it to the actual React project tooling. Admin routes must be protected for usability, but Express must independently enforce Admin permissions.

### 5.2 React Native + Expo Android Application

The mobile application should contain customer-facing features only for the initial mobile release. It should reuse the same API contracts and domain terms as web. Platform-specific responsibilities include secure token storage, document/image picker access, network state handling, Android notification permissions, and deep-link handling for payment return flows.

Do not share UI components directly between React DOM and React Native. Share API types, validation schemas, and framework-independent utilities only where they can be kept platform-neutral.

### 5.3 Client State and Trust Boundary

- Client state is for display and workflow convenience, not authority.
- The backend recalculates prices and revalidates configurations on submission.
- Client-provided `userId`, `role`, order status, payment status, total amount, or Admin flag must never be trusted.
- After payment redirect, the client queries the backend for the verified payment state.
- Retryable submissions should use a client-generated idempotency key where applicable and the backend must enforce uniqueness/duplicate protection.

## 6. API Architecture

### 6.1 API Conventions

- Base path: `/api/v1`.
- Transport: HTTPS in deployed environments.
- Format: JSON, except controlled file upload/download operations.
- Authentication: secure session/refresh strategy selected for web and mobile.
- Validation: validate path, query, body, and relevant headers on the backend using a schema library (for example, Zod; final choice is an implementation decision).
- Responses: consistent success/error envelope and appropriate HTTP status codes.
- Pagination: cursor or page-based pagination for catalogue, quotation, order, and Admin lists.
- API documentation: maintain an OpenAPI specification or equivalent contract as endpoints are implemented.

### 6.2 Logical API Groups

| Group | Example resource paths (illustrative) |
|---|---|
| Authentication | `/auth/register`, `/auth/login`, `/auth/google`, `/auth/refresh`, `/auth/logout` |
| Customer | `/customers/me` |
| Catalogue | `/categories`, `/offerings`, `/offerings/:id` |
| Configuration/pricing | `/offerings/:id/configuration`, `/pricing/quote` |
| Files | `/files/upload-intents`, `/files/:id`, `/files/:id/download` |
| Quotations | `/quotations`, `/quotations/:id`, `/quotations/:id/responses`, `/quotations/:id/confirm-order` |
| Orders | `/orders`, `/orders/:id`, `/orders/:id/approval`, `/orders/:id/cancellation` |
| Payments | `/orders/:id/payment-intents`, `/payments/:id`, `/webhooks/payments/:provider` |
| Production | `/orders/:id/production`, `/orders/:id/production-history` |
| Admin | `/admin/customers`, `/admin/categories`, `/admin/offerings`, `/admin/quotations`, `/admin/orders`, `/admin/payments`, `/admin/analytics` |

These are naming examples, not a finalized API contract. Use HTTP methods and status codes consistently; do not let a client directly set authoritative payment/order/production status through a generic update endpoint.

### 6.3 Error Model

Return safe, consistent errors containing:
- stable application error code;
- human-readable message appropriate to the caller;
- optional field-level validation details;
- request/correlation identifier.

Do not expose stack traces, SQL errors, provider secrets, internal file paths, or access tokens. Log detailed diagnostics on the server with sensitive values redacted.

## 7. Domain and Data Architecture

### 7.1 Conceptual Relationships

```mermaid
erDiagram
    USER ||--o| CUSTOMER_PROFILE : has
    CATEGORY ||--o{ OFFERING : contains
    OFFERING ||--o{ CONFIG_OPTION : defines
    OFFERING ||--o{ PRICING_RULE : uses
    USER ||--o{ QUOTATION_REQUEST : submits
    QUOTATION_REQUEST ||--o{ QUOTATION_VERSION : has
    USER ||--o{ ORDER : places
    QUOTATION_VERSION o|--o| ORDER : may_create
    ORDER ||--o{ PAYMENT : has
    ORDER ||--o{ PRODUCTION_HISTORY : records
    ORDER ||--o{ ORDER_ASSET : attaches
    QUOTATION_REQUEST ||--o{ QUOTE_ASSET : attaches
    USER ||--o{ NOTIFICATION : receives
    USER ||--o{ AUDIT_EVENT : performs
```

The diagram is conceptual. Exact relationships/cardinalities must be finalized in `06-database-design.md`.

### 7.2 Core Data Concepts

- **User:** authentication identity, account state, and account type/access assignments.
- **CustomerProfile:** customer-specific contact/profile data.
- **Category:** catalogue grouping.
- **Offering:** a PRINT_PRODUCT or DESIGN_SERVICE with publication state and order route.
- **ConfigOption:** allowed customization input and its validation metadata.
- **PricingRule:** one supported pricing rule type and its parameters.
- **QuotationRequest:** original customer requirements and request lifecycle.
- **QuotationVersion:** immutable commercial offer issued for a request, including terms and expiry.
- **Order:** confirmed transaction and review state.
- **OrderSnapshot:** offering/configuration/price/terms copied at order confirmation.
- **Asset:** private storage metadata and ownership/association.
- **PaymentAttempt/Payment:** internal payment attempt plus provider-confirmed transaction state.
- **ProviderEvent:** unique provider callback/event reference used for idempotent processing.
- **ProductionHistory:** timestamped production status changes.
- **Notification:** in-app/outbound delivery record.
- **AuditEvent:** actor, action, target, timestamp, and safe metadata.

### 7.3 Important Data Integrity Rules

1. Use PostgreSQL `NUMERIC/DECIMAL` (through Prisma Decimal) or an explicitly defined integer minor-unit approach for money. Do not use JavaScript floating-point numbers as the authoritative financial representation.
2. Store currency with each commercial amount; do not assume every future provider or transaction uses the same currency.
3. Snapshot the offering details, selected options, quantity, price breakdown, currency, and terms when a quotation is issued/accepted or an order is confirmed.
4. Issued quotation versions are immutable. A revision creates a new version.
5. Store payment provider references with uniqueness constraints where required to prevent duplicate event/transaction processing.
6. Use database transactions for order conversion, order approval/payment-term updates, and verified payment reconciliation.
7. Use foreign keys and explicit delete/retention rules. Avoid cascading deletion of financial or order history.
8. Record timestamps in UTC; render in the user's/local business timezone in the clients.
9. Keep order review state, payment state, and production state separate.

## 8. Key Business Flow Architecture

### 8.1 Direct Order Sequence

```mermaid
sequenceDiagram
    actor Customer
    participant Client as React Web/Android
    participant API as Express API
    participant DB as PostgreSQL
    participant Admin
    participant Pay as Card/Koko
    Customer->>Client: Configure offering
    Client->>API: Validate configuration / calculate price
    API->>DB: Load active offering/options/rules
    DB-->>API: Current configuration and rules
    API-->>Client: Valid configuration + server price
    Customer->>Client: Submit direct order
    Client->>API: Create order (idempotency key)
    API->>DB: Revalidate and save order snapshot
    DB-->>API: Order reference / review state
    API-->>Client: Submitted for Admin review
    Admin->>API: Approve order and set payment terms
    API->>DB: Save approval and payment terms
    API-->>Client: Payment required
    Customer->>Pay: Complete full/advance payment
    Pay-->>API: Signed event / verification response
    API->>API: Verify provider event and idempotency
    API->>DB: Record verified payment and update balance atomically
    API-->>Client: Verified payment state
```

### 8.2 Quotation Conversion Sequence

```mermaid
sequenceDiagram
    actor Customer
    participant Client
    participant API
    participant DB
    actor Admin
    Customer->>Client: Submit quote request
    Client->>API: Create quotation request
    API->>DB: Save request/configuration/file references
    Admin->>API: Issue quotation version
    API->>DB: Save immutable quote version + expiry
    API-->>Client: Notify quote available
    Customer->>Client: Accept quotation
    Client->>API: Respond to current quote version
    API->>DB: Record acceptance
    API-->>Client: Show order review
    Customer->>Client: Confirm order
    Client->>API: Confirm conversion (idempotency key)
    API->>DB: Create order from accepted quote snapshot
    API-->>Client: Order submitted for Admin review
```

### 8.3 Payment Event Processing

The backend must:
1. Receive a provider callback/webhook at a dedicated endpoint.
2. Verify authenticity/signature or query the provider's trusted verification API.
3. Validate the merchant account, transaction reference, amount, currency, and expected order/payment attempt.
4. Check whether the provider event/transaction has already been processed.
5. Persist the provider event and payment outcome in a database transaction.
6. Recalculate verified paid total and outstanding balance.
7. Unlock the next business action only after the required state is committed.
8. Return the provider-expected response and log a correlation reference.

If database persistence fails after provider success, the system must reconcile/retry safely; it must not lose the provider reference or double-count the transaction.

## 9. Authentication and Authorization Architecture

### 9.1 Authentication

- Password credentials are stored as a strong one-way hash using an approved password hashing algorithm and configuration.
- Google identity tokens are verified by the backend, including signature, issuer, audience, expiry, and relevant claims.
- Do not merge a Google identity with an existing password account solely because an unverified email string matches.
- Use short-lived access credentials and a controlled refresh/session mechanism with expiration, rotation, and revocation.
- For web, prefer secure, HttpOnly, SameSite cookies for refresh/session credentials where compatible with the chosen deployment and CSRF strategy.
- For Android, store refresh credentials in platform-protected secure storage (Expo SecureStore or an approved equivalent), not ordinary unencrypted application storage.
- Admin accounts require MFA under the proposed policy.

The final cookie vs bearer token implementation, access-token lifetime, refresh lifetime, CSRF policy, and MFA method must be documented before authentication is considered release-ready.

### 9.2 Authorization

- Deny by default.
- Check customer ownership in the service/API layer for every quotation, order, payment, and file resource.
- Check Admin permissions on the backend, not only in React route guards.
- Keep role/permission identifiers out of client-controlled request fields.
- Validate state transition permissions as well as user role.
- Use non-guessable public references as defense in depth, not as a replacement for authorization.

## 10. File Storage Architecture

Recommended approach:

1. Backend authorizes an upload and issues a short-lived upload intent or accepts the upload through a controlled endpoint.
2. File is stored in a private object-storage bucket/container; public access is disabled.
3. Backend validates extension, declared content type, actual file signature/content, size, and count.
4. File is scanned or quarantined according to the selected security service/policy before staff/customer downloads are enabled.
5. Database stores metadata (owner, object key, original filename, MIME type, size, checksum, validation state, upload time, and associated quotation/order).
6. Download requests pass through an authorization check and use a short-lived signed URL or controlled stream.
7. Retention/deletion follows the approved business and privacy policy; do not delete files needed for active orders or legally required records.

**MVP format proposal:** PDF, JPG/JPEG, PNG. Maximum file size, total attachment size, maximum count, image/PDF preview support, retention duration, and malware-scanning provider remain to be decided. Never trust a filename extension alone.

## 11. Pricing and Commercial Snapshot Architecture

### 11.1 MVP Pricing Types

- Fixed price.
- Quantity-tier price (price tiers or unit price bands).
- Fixed option add-on (additional cost for selected supported options).

The pricing module should use a small registry of supported rule handlers. It should not evaluate arbitrary JavaScript, SQL, or user-entered expressions. A configuration that the pricing module cannot price safely is routed to quotation.

### 11.2 Calculation Requirements

- Validate all option IDs/values against the current offering configuration.
- Calculate on the backend using decimal-safe arithmetic.
- Return a componentized price breakdown and currency.
- Snapshot the calculation/rule version when the commercial offer or order is confirmed.
- Define rounding, tax, discount, fee, and currency policies before enabling them.
- If an Admin overrides a price, require a reason and audit event.

## 12. Quotation, Order, Payment, and Production State Separation

Do not use one generic `status` field for every lifecycle.

| Domain | Proposed states/attributes | Notes |
|---|---|---|
| Quotation request | Submitted, Under Review, Awaiting Customer, Closed/Declined/Expired | A request can have multiple quotation versions |
| Quotation version | Draft, Issued, Superseded, Accepted, Declined, Expired | Issued version is immutable |
| Order review | Submitted, Approved, Rejected, Cancelled | Exact cancellation rules require approval |
| Payment | Pending, Succeeded, Failed, Cancelled, Partially Paid, Paid; refund state only if approved | Provider event verification required |
| Production | Not Started, In Production, Production Completed | Separate from order/payment state; proposed simple lifecycle |

These are recommended MVP values. State names, allowed transitions, and exception handling must be signed off by the business owner before production implementation.

## 13. Notifications Architecture

- The business operation commits first; notification delivery happens after commit.
- Store in-app notification records in PostgreSQL.
- Send transactional email for important account, quotation, order, and payment events where configured.
- Add Android push delivery when the Android app is released and the selected provider is configured.
- Use a retryable notification job/worker or a simple persisted outbox pattern; notification failure must not reverse a payment/order/production update.
- Do not include private artwork links, passwords, payment credentials, or excessive personal data in notification content.

For a small MVP, a database-backed outbox processed by a scheduled/background worker is sufficient; introduce a message broker only if scale/reliability requirements justify it.

## 14. Analytics Architecture

The MVP dashboard should query authoritative order and payment records and calculate:

- Number of orders created in a selected date range.
- Order value (approved/submitted basis must be explicitly labeled).
- Verified payments received.
- Outstanding balance on eligible orders.
- Counts by order review status and production status.

Do not equate order value with cash received. Define date basis (created date, approval date, payment date, or production completion date), currency, tax treatment, and cancellation/rejection inclusion before dashboard acceptance. For the MVP, use indexed database queries; do not introduce a separate analytics warehouse.

## 15. Deployment and Environment Architecture

### 15.1 Logical Environments

- **Development:** local developer environment, non-production database, sandbox/mock external integrations.
- **Test/Staging:** deployed environment for integration, payment sandbox, file security, and end-to-end testing.
- **Production:** production database, real provider credentials, private storage, backups, monitoring, and restricted administrative access.

### 15.2 Deployment Components

| Component | Deployment need |
|---|---|
| React web/Admin | Static hosting or web application hosting with environment-specific API base URL |
| Express API | Node.js application hosting with HTTPS and secure secret configuration |
| PostgreSQL | Managed or securely administered database with backups and restricted network access |
| File storage | Private object storage with encryption/access policies and lifecycle controls |
| Worker | Background task runner for notifications, file scan follow-up, and reconciliation jobs if required |
| Monitoring/logging | Centralized redacted application logs, error tracking, health checks, and alerting |

Hosting vendors and regions are not selected in this document. Keep development/staging/production credentials and data separated. Never use production payment credentials in development.

### 15.3 Configuration and Secrets

Use environment variables or a secrets manager for database URLs, JWT/session secrets, Google client configuration, payment API keys, webhook secrets, storage keys, and notification credentials. Commit only a documented `.env.example` with placeholder names, never real secret values.

## 16. Security Controls Checklist

- HTTPS for deployed clients, API, and provider callbacks.
- Password hashing; secure access/refresh lifecycle; logout/revocation.
- Google token verification and safe account-linking policy.
- Admin MFA and controlled Admin provisioning.
- Server-side authorization and resource ownership checks on all APIs.
- Input validation and output encoding; safe error messages.
- Rate limits on auth, recovery, uploads, and payment initiation.
- CORS allowlist for known web origins; appropriate security headers.
- CSRF protection if cookie-based authentication is used.
- Private object storage, content validation, malware scan/quarantine policy, expiring downloads.
- Payment webhook signature/verification and idempotency.
- Audit logging for sensitive actions.
- Dependency updates, secret scanning, backup/restore test, and incident response procedure before production.

## 17. Testing Strategy at Architecture Level

| Test level | Main focus |
|---|---|
| Unit | Pricing handlers, configuration validation, state transition rules, balance calculations, permission policy |
| Integration | Express services with PostgreSQL/Prisma, transaction rollback, quote conversion, payment webhook idempotency |
| API contract | Request/response validation, versioning, error format, authorization |
| Security | IDOR/BOLA, privilege escalation, file access, auth rate limits, webhook spoof/replay |
| Provider sandbox | Card/Koko initiation, pending/success/failure callbacks, amount/reference mismatch |
| Web E2E | Browse → configure → quote/direct order → approval → payment → production tracking |
| Android E2E | Login, browse, configure, upload, quote/order, notifications, tracking |
| Operational | Backup restore, log redaction, health check, provider outage/retry behaviour |

## 18. Risks and Mitigations

| Risk | Architectural response |
|---|---|
| Business rules change during build | Centralize rules in domain services and maintain decision register |
| Generic configurator becomes too complex | Limit option types and route unsupported combinations to quotation |
| Price drift between clients | Server-side pricing and immutable snapshots |
| Quote/order duplicate creation | Idempotency keys and unique constraints for conversion |
| Payment callback duplicated or forged | Provider verification, event uniqueness, idempotent transaction |
| Private artwork exposed | Private storage, ownership checks, expiring access |
| Admin privilege escalation | Server-side permission checks, MFA, audit logs |
| Too much infrastructure too early | Modular monolith, one PostgreSQL database, no microservices for MVP |
| Web/mobile behaviour diverges | Single API contract and backend business rules |

## 19. Architecture Decisions and Open Items

| ID | Decision | Current proposal/status |
|---|---|---|
| ADR-001 | Architecture style | Modular monolith; proposed |
| ADR-002 | API style | REST/JSON `/api/v1`; proposed |
| ADR-003 | Admin UI | Protected section in same React web app; proposed |
| ADR-004 | Backend data access | Prisma + PostgreSQL; selected stack |
| ADR-005 | File storage | Private object storage; provider TBD |
| ADR-006 | Payment integration | Card and Koko adapters; exact providers/APIs to verify |
| ADR-007 | Authentication | Email/password + Google; session/token details TBD |
| ADR-008 | Admin MFA | Required for Admin; method TBD |
| ADR-009 | Notification delivery | DB-backed in-app notification + transactional email; Android push later |
| ADR-010 | Worker mechanism | Simple persisted outbox/background worker; final hosting approach TBD |
| ADR-011 | Currency | LKR planning assumption; confirm |
| ADR-012 | Hosting/region | TBD |
| ADR-013 | Performance/availability targets | Define before production |
| ADR-014 | Backups and recovery | Define RPO/RTO and test restore before production |
| ADR-015 | API schema tooling | OpenAPI recommended; tool TBD |

## 20. Preconditions Before Database Design and Production Build

Before finalizing the database schema and committing to payment/order implementation, approve or specify:

1. Initial catalogue examples and which are print products vs design services.
2. Direct/quote route for each launch offering.
3. Whether all proposed quotation version/expiry rules are accepted.
4. Advance amount policy and remaining-balance due milestone.
5. Currency, taxes, discounts, fees, and rounding.
6. Exact Card and Koko provider integrations and sandbox availability.
7. File size/count limits, storage provider, scan policy, and retention.
8. Cancellation/refund policy.
9. Production status names and transitions.
10. Admin MFA method and Admin account provisioning.
11. Notification events/channels.
12. Minimum Android version and web browser support.
13. Hosting, environment, backup, monitoring, and performance targets.

---

**Revision 0.1:** Initial proposed system architecture aligned to CraftFlow v0.3 requirements and the selected React, React Native/Expo, Node/Express, PostgreSQL, and Prisma stack.
