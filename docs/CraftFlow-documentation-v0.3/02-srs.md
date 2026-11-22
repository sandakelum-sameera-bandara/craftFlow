# CraftFlow — Software Requirements Specification (SRS)

| Field | Details |
|---|---|
| Project | CraftFlow |
| Document ID | CF-DOC-002 |
| Version | 0.3 |
| Status | Draft — proposed MVP rules included; business approval pending |
| Last updated | 2026-11-22 |
| Related documents | [01-project-charter.md](01-project-charter.md), [03-user-roles.md](03-user-roles.md), [04-user-workflows.md](04-user-workflows.md), [05-system-architecture.md](05-system-architecture.md) |

> **Important:** “Proposed” requirements are recommended defaults for review, not confirmed business policies. The unresolved decisions are collected in Section 12. Do not treat a TBD item as an implementation acceptance criterion.

## 1. Introduction

### 1.1 Purpose

This SRS defines the functional behaviour, quality requirements, external interfaces, business rules, and acceptance criteria for the CraftFlow MVP. It is intended for the business owner, designers, developers, testers, and operations personnel.

### 1.2 Product Scope

CraftFlow supports physical printing products and selected design services. Customers browse and configure offerings, upload supported files, receive an automatic server-calculated price when the configured pricing model supports it or submit a quotation request, place an order, pay in full or by an agreed advance, and track production progress. Administrators manage catalogue, prices, quotations, orders, payments, production progress, and basic analytics.

The initial mobile target is Android. The recommended release sequence is web first and Android subsequently. CraftFlow does not manage delivery or shipment tracking.

### 1.3 Intended Interfaces

- Customer web application: React + TypeScript.
- Administration interface: protected routes in the same React + TypeScript web application for the MVP (proposed).
- Customer mobile application: React Native + Expo for Android.
- Backend: Node.js + Express + TypeScript, exposing a versioned REST/JSON API.
- Database: PostgreSQL accessed through Prisma.
- External interfaces: Google identity, Card payment provider, Koko, private file storage, and notification services.

### 1.4 Definitions

| Term | Definition |
|---|---|
| Offering | A catalogue entry representing either a physical printing product or a selected design service |
| PRINT_PRODUCT | An offering that results in a physical printed item |
| DESIGN_SERVICE | A selected digital/design service, with its own applicable configuration fields |
| Customization option | A product/service attribute, such as size, material, finish, quantity, package, or revision count |
| Pricing rule | A supported rule used by the backend to calculate a price |
| Quotation request | A customer's request for a formal price offer |
| Quotation version | A specific issued version of commercial terms for a quotation request |
| Order | A confirmed customer instruction for the business to fulfil an offering configuration |
| Payment arrangement | Full payment or advance payment for an approved order |
| Payment | A recorded payment attempt/transaction and its provider-verified outcome |
| Production status | Customer-visible progress of production work; distinct from order and payment status |
| Snapshot | A stored copy of important commercial/configuration details as they were when the transaction was confirmed |
| Admin | An authenticated account with administrative privileges |

### 1.5 Requirement Language and Status

- **Shall / Must:** mandatory within the stated release scope.
- **Should:** recommended but not release-blocking unless upgraded.
- **Proposed:** recommended rule requiring owner approval.
- **TBD:** unresolved; it must be decided before the related feature is finalized.

## 2. Overall Description

### 2.1 Product Perspective

The web and Android clients use one backend API and one PostgreSQL database. The backend is authoritative for authentication decisions, permissions, catalogue availability, configuration validation, prices, quotation terms, order state, payment state, and production status. Client-side calculations may be used for display previews only and must not determine the payable amount.

### 2.2 Product Functions

1. Customer identity and profile management.
2. Public catalogue browsing, search, and filtering.
3. Product/service configuration.
4. Private design/reference file upload.
5. Server-side pricing for supported pricing models.
6. Quotation request, version, response, and acceptance/revision handling.
7. Direct order placement and quotation-to-order confirmation.
8. Administrator order approval/rejection.
9. Full and advance payment through Card and Koko.
10. Production-only progress updates and customer tracking.
11. Customer notifications and order history.
12. Basic sales/order dashboard.

### 2.3 User Classes

- Guest.
- Customer.
- Admin (one all-purpose role proposed for MVP).

See [03-user-roles.md](03-user-roles.md). More granular administrator roles are deferred.

### 2.4 Constraints

- The specified stack is React + TypeScript, React Native + Expo, Node.js + Express + TypeScript, PostgreSQL, and Prisma.
- The server, not the browser/app, is authoritative for price and payment outcomes.
- The initial customer mobile platform is Android only.
- Card and Koko integration depends on merchant onboarding, provider APIs, transaction eligibility, and callback/webhook capabilities.
- Uploaded files must be private and access-controlled.
- No delivery/shipment management is included.

## 3. Functional Requirements

Priorities: **Must** = MVP requirement; **Should** = desirable; **Proposed** = requires owner approval; **TBD** = not yet testable until a decision is made.

### 3.1 Authentication and Customer Accounts

| ID | Requirement | Priority |
|---|---|---|
| FR-AUTH-001 | The system shall allow a guest to register a customer account using the mandatory fields defined in the approved registration form. | Must; field list TBD |
| FR-AUTH-002 | The system shall validate registration data on the backend and reject missing, malformed, or policy-invalid values. | Must |
| FR-AUTH-003 | The system shall allow a customer to authenticate using the configured email/password method. | Must |
| FR-AUTH-004 | The system shall support Google authentication by verifying the identity token on the backend and applying the approved account-linking policy. | Must |
| FR-AUTH-005 | The system shall allow a customer to log out and invalidate/revoke the applicable session or refresh credential. | Must |
| FR-AUTH-006 | The system shall allow a customer to view and update permitted profile fields. | Must |
| FR-AUTH-007 | The system should provide a secure password-reset flow with single-use, expiring reset tokens. | Should |
| FR-AUTH-008 | The system shall require authentication before a user submits a quotation request or an order. | Must |
| FR-AUTH-009 | The system shall prevent public registration from granting administrator privileges. | Must |
| FR-AUTH-010 | The system shall require multi-factor authentication for Admin accounts. | Proposed |
| FR-AUTH-011 | The system shall allow an authorized Admin to suspend/reactivate a customer account and shall block protected customer actions for suspended accounts. | Proposed |

### 3.2 Catalogue, Search, and Filtering

| ID | Requirement | Priority |
|---|---|---|
| FR-CAT-001 | The system shall display only active/published categories to catalogue users. | Must |
| FR-CAT-002 | The system shall display only active/published offerings and their public descriptive information. | Must |
| FR-CAT-003 | The system shall allow users to browse offerings by category. | Must |
| FR-CAT-004 | The system shall search active offerings by offering name and description. | Must |
| FR-CAT-005 | The system shall filter catalogue results by category and offering type. Additional filters require an approved field list. | Must |
| FR-CAT-006 | The system shall exclude inactive/unpublished offerings from customer search and category results. | Must |
| FR-CAT-007 | The system shall paginate catalogue list results or use an equivalent bounded loading mechanism. | Must |
| FR-CAT-008 | The system shall support one of three order-route values per offering: DIRECT_ONLY, QUOTE_ONLY, or DIRECT_OR_QUOTE. | Proposed |
| FR-CAT-009 | The system shall display the available customer action(s) based on the offering's route and configuration eligibility. | Must |
| FR-CAT-010 | The system shall allow guests to browse and configure eligible offerings without submitting a quotation/order. | Proposed |

### 3.3 Product/Service Configuration

| ID | Requirement | Priority |
|---|---|---|
| FR-CUS-001 | The system shall display the active configuration options defined for the selected offering. | Must |
| FR-CUS-002 | The system shall allow the user to select or enter values using the option types enabled for the offering. | Must |
| FR-CUS-003 | The backend shall validate required options, allowed values, quantity limits, and configured dependencies before accepting a transaction. | Must |
| FR-CUS-004 | The system shall support a constrained set of option types for the MVP: text, number, dropdown, radio selection, checkbox, and file attachment. | Proposed |
| FR-CUS-005 | The system shall preserve the selected configuration as a transaction snapshot when a quotation or order is submitted. | Must |
| FR-CUS-006 | The system shall prevent a customer from submitting a configuration for a deactivated offering or unavailable option. | Must |
| FR-CUS-007 | The system shall support different configuration definitions for PRINT_PRODUCT and DESIGN_SERVICE offerings. | Proposed |

### 3.4 File Uploads

| ID | Requirement | Priority |
|---|---|---|
| FR-FILE-001 | The system shall allow authenticated customers to attach supported files to a quotation request or order when the offering permits uploads. | Must |
| FR-FILE-002 | The MVP shall initially allow PDF, JPG/JPEG, and PNG files. | Proposed |
| FR-FILE-003 | The system shall enforce configured per-file size, total transaction size, and file-count limits on the backend. | Must; limits TBD |
| FR-FILE-004 | The system shall validate file extension, declared MIME type, and detected file content before making the file available to staff. | Must |
| FR-FILE-005 | The system shall store customer files in private storage and serve them only after an authorization check through an expiring access mechanism. | Must |
| FR-FILE-006 | The system shall associate each uploaded file with the uploading customer and the relevant quotation/order record. | Must |
| FR-FILE-007 | The system should scan uploaded files for malware or quarantine files until the configured security check completes. | Should; service TBD |
| FR-FILE-008 | The system shall retain file metadata and prevent catalogue deactivation or transaction changes from silently reassigning a file to another customer. | Must |

### 3.5 Pricing

| ID | Requirement | Priority |
|---|---|---|
| FR-PRICE-001 | The backend shall calculate a price from the offering, valid configuration, quantity, and active pricing rules. | Must |
| FR-PRICE-002 | The MVP shall support fixed-price, quantity-tier, and fixed option-add-on pricing models. | Proposed |
| FR-PRICE-003 | The backend shall return the supported price breakdown, including base/quantity amount and configured add-ons. | Must |
| FR-PRICE-004 | If the selected configuration has no supported automatic pricing rule, the system shall indicate that a quotation is required and shall not invent or accept a client-supplied total. | Must |
| FR-PRICE-005 | The backend shall recalculate the price whenever a price-affecting option or quantity changes. | Must |
| FR-PRICE-006 | The system shall snapshot the accepted price, currency, selected configuration, and pricing breakdown against the quotation/order. | Must |
| FR-PRICE-007 | The backend shall reject any submitted total that does not match its own calculation. | Must |
| FR-PRICE-008 | An authorized Admin may apply an order-specific price adjustment only with a recorded reason and audit entry. | Proposed |
| FR-PRICE-009 | The system shall apply the approved currency precision and rounding policy consistently. | Must; policy TBD |
| FR-PRICE-010 | The system shall not silently apply taxes, discounts, delivery charges, or fees until those policies are defined and configured. | Must |

### 3.6 Quotation Management

| ID | Requirement | Priority |
|---|---|---|
| FR-QUOTE-001 | The system shall allow an authenticated customer to submit a quotation request containing the offering, configuration, quantity, required contact details, and permitted reference files. | Must |
| FR-QUOTE-002 | The system shall generate a unique human-readable reference or unique identifier for each quotation request. | Must |
| FR-QUOTE-003 | The system shall allow authorized Admin users to view and review quotation requests. | Must |
| FR-QUOTE-004 | The system shall allow an Admin to issue a quotation containing an amount, currency, scope/configuration snapshot, terms, issue date, and expiry date. | Must; expiry duration policy TBD |
| FR-QUOTE-005 | The system shall retain each issued quotation as an immutable version; a revision shall create a new version rather than overwrite a previously issued version. | Proposed |
| FR-QUOTE-006 | The system shall allow the customer to accept, decline, or request a revision to the current issued quotation version before its expiry. | Must |
| FR-QUOTE-007 | The system shall reject acceptance of an expired, superseded, or already responded-to quotation version. | Must |
| FR-QUOTE-008 | The system shall retain quotation request status, quotation versions, customer responses, timestamps, and relevant history. | Must |
| FR-QUOTE-009 | After acceptance, the system shall display an order review/confirmation step; a separate customer confirmation shall create the order. | Proposed |
| FR-QUOTE-010 | An order created from an accepted quotation shall use the accepted quotation's commercial and configuration snapshot and shall not silently recalculate its agreed price. | Must |
| FR-QUOTE-011 | The system shall notify the customer when a quotation is issued or revised through the configured channels. | Must for in-app; email channel proposed |

### 3.7 Order Management

| ID | Requirement | Priority |
|---|---|---|
| FR-ORDER-001 | The system shall allow an authenticated customer to submit a direct order only when the offering route and configuration permit direct ordering. | Must |
| FR-ORDER-002 | The system shall allow an order to be created after the customer accepts a valid quotation and separately confirms the order. | Proposed |
| FR-ORDER-003 | The system shall generate a unique order reference for each submitted order. | Must |
| FR-ORDER-004 | For the MVP, an order shall contain one configured offering. A multi-item cart/order is deferred. | Proposed |
| FR-ORDER-005 | The system shall store an order snapshot containing offering identity/details, configuration, quantity, price, currency, terms, and relevant file references. | Must |
| FR-ORDER-006 | The system shall allow an authorized Admin to review a submitted order and approve or reject it. | Must |
| FR-ORDER-007 | The system shall record order status changes, actor, timestamp, and rejection reason where applicable. | Must |
| FR-ORDER-008 | The customer shall be able to view only their own order list and order details. | Must |
| FR-ORDER-009 | The customer shall be able to view the production progress of their own orders. | Must |
| FR-ORDER-010 | The system shall preserve historical order snapshots when catalogue, option, or price data changes. | Must |
| FR-ORDER-011 | The customer shall be allowed to request cancellation before Admin approval; cancellation after approval shall require Admin review. | Proposed |
| FR-ORDER-012 | The system shall not offer customer self-service cancellation after production has started in the MVP. | Proposed |

### 3.8 Payments

| ID | Requirement | Priority |
|---|---|---|
| FR-PAY-001 | The system shall allow payment initiation only for an approved order with a non-zero amount due. | Proposed |
| FR-PAY-002 | The system shall support Card and Koko payment options, subject to provider integration and transaction availability. | Must |
| FR-PAY-003 | The system shall support full-payment and advance-payment arrangements. | Must |
| FR-PAY-004 | The Admin shall set the payment arrangement and advance amount/percentage for an order before the customer is asked to pay. | Proposed |
| FR-PAY-005 | The system shall snapshot the payment arrangement, amount due now, total payable, and remaining balance when payment terms are confirmed. | Must |
| FR-PAY-006 | The system shall verify payment outcomes using a trusted server-to-server provider response, signed webhook, or provider verification API. | Must |
| FR-PAY-007 | A browser/app redirect alone shall never mark a payment as successful. | Must |
| FR-PAY-008 | The system shall record provider, provider transaction reference, internal reference, amount, currency, status, timestamps, and related order. | Must |
| FR-PAY-009 | The system shall process repeated provider callbacks idempotently so the same provider event cannot increase the paid balance more than once. | Must |
| FR-PAY-010 | The system shall track total order amount, verified amount paid, and outstanding balance separately. | Must |
| FR-PAY-011 | The system shall allow a subsequent payment of the outstanding balance when it becomes due under the approved policy. | Must; due trigger proposed as production completed |
| FR-PAY-012 | The proposed workflow shall allow production to start only after the configured required payment (full amount or approved advance) is verified. | Proposed |
| FR-PAY-013 | The remaining balance shall become due when production is marked completed under the proposed MVP policy. | Proposed |
| FR-PAY-014 | The system shall handle pending, successful, failed, cancelled, and unverifiable outcomes without falsely marking an order fully paid. | Must |
| FR-PAY-015 | The system shall not store raw card numbers, CVV values, or provider authentication secrets. | Must |
| FR-PAY-016 | Refund execution/automation is excluded from the MVP unless provider capabilities and a business refund policy are approved; any externally processed refund must be recorded for reconciliation. | Proposed |

### 3.9 Order and Production Status

| ID | Requirement | Priority |
|---|---|---|
| FR-STATUS-001 | The system shall maintain an order-review state separately from payment state and production state. | Must |
| FR-STATUS-002 | The system shall maintain payment state independently from production status. | Must |
| FR-STATUS-003 | The proposed MVP production lifecycle shall use Not Started, In Production, and Production Completed. | Proposed |
| FR-STATUS-004 | Only an authorized Admin shall update production status in the MVP. | Proposed |
| FR-STATUS-005 | The system shall reject production transitions that do not follow the approved transition sequence. | Must |
| FR-STATUS-006 | The system shall store a timestamped history for every production-status change, including actor and optional note. | Must |
| FR-STATUS-007 | The customer shall see the current production status and customer-visible update history for their own order. | Must |
| FR-STATUS-008 | CraftFlow shall not represent delivery, dispatch, courier, or shipment tracking as production states. | Must |

### 3.10 Administration and Analytics

| ID | Requirement | Priority |
|---|---|---|
| FR-ADMIN-001 | The system shall restrict administrative routes and APIs to authenticated Admin accounts. | Must |
| FR-ADMIN-002 | The system shall allow Admins to search and view customer records needed for business operations. | Must |
| FR-ADMIN-003 | The system shall allow Admins to create, update, organize, publish, and deactivate categories. | Must |
| FR-ADMIN-004 | The system shall allow Admins to create, update, publish, and deactivate catalogue offerings. | Must |
| FR-ADMIN-005 | The system shall allow Admins to define offering type, customization fields, allowed values, required state, and supported dependencies. | Must |
| FR-ADMIN-006 | The system shall allow Admins to configure the offering order route and supported pricing rules. | Must |
| FR-ADMIN-007 | The system shall allow Admins to review quotation requests and issue/revise quotations. | Must |
| FR-ADMIN-008 | The system shall allow Admins to approve/reject orders and record a rejection reason. | Must |
| FR-ADMIN-009 | The system shall allow Admins to update production progress within the approved lifecycle. | Must |
| FR-ADMIN-010 | The system shall allow Admins to view payment attempts, verified payments, and outstanding balances. | Must |
| FR-ADMIN-011 | The MVP dashboard shall show order count, order value, verified payments received, outstanding balances, and order counts by status for a selected date range. | Proposed |
| FR-ADMIN-012 | Dashboard metrics shall distinguish order value from verified cash/payment received and shall state the currency and date basis. | Must |
| FR-ADMIN-013 | The system shall record an audit event for price changes, quotation issuance/revision, order approval/rejection, payment reconciliation, production updates, and Admin access changes. | Must |
| FR-ADMIN-014 | The MVP shall use one all-purpose Admin role, with server-side permission checks structured so separate roles can be introduced later. | Proposed |

### 3.11 Notifications

| ID | Requirement | Priority |
|---|---|---|
| FR-NOTIF-001 | The system shall create an in-app notification for important quotation, order, payment, and production events. | Proposed |
| FR-NOTIF-002 | The system shall send transactional email for account and important quotation/order/payment events where an email address is available and the channel is configured. | Proposed |
| FR-NOTIF-003 | The Android release shall support push notifications for selected customer events, subject to notification permission and provider setup. | Proposed |
| FR-NOTIF-004 | Failure to deliver a notification shall not roll back a successfully committed order, payment, quotation, or production update. | Must |

### 3.12 Android Application

| ID | Requirement | Priority |
|---|---|---|
| FR-MOB-001 | The Android application shall support customer registration and login using the approved authentication methods. | Must for Android release |
| FR-MOB-002 | The Android application shall browse and search the same active catalogue exposed by the backend. | Must for Android release |
| FR-MOB-003 | The Android application shall use the same backend configuration validation and price calculation rules as web. | Must for Android release |
| FR-MOB-004 | The Android application shall upload supported files within server-enforced limits. | Must for Android release |
| FR-MOB-005 | The Android application shall submit quotation requests and eligible direct orders. | Must for Android release |
| FR-MOB-006 | The Android application shall display notifications according to the configured mobile notification policy. | Must for Android release |
| FR-MOB-007 | The Android application shall display the customer's quotations, order history, payment summary, and production progress. | Must for Android release |
| FR-MOB-008 | The Android application shall not independently determine final prices, payment success, authorization, or production state. | Must for Android release |

## 4. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-SEC-001 | Password security | Passwords shall be hashed using a current, approved password-hashing algorithm with suitable parameters; plaintext passwords shall never be stored. |
| NFR-SEC-002 | Authentication | Protected API operations shall require valid authentication, and refresh/session credentials shall have expiry, rotation, and revocation behaviour. |
| NFR-SEC-003 | Authorization | The backend shall enforce customer ownership and Admin permissions on every protected resource and operation. |
| NFR-SEC-004 | IDOR protection | Guessing or changing a record identifier shall not allow one customer to access another customer's quotation, order, payment, or file. |
| NFR-SEC-005 | Admin protection | Admin accounts shall require MFA under the proposed policy; Admin operations shall be auditable. |
| NFR-SEC-006 | Input validation | The backend shall validate request bodies, query parameters, path parameters, and uploaded-file metadata against server-defined schemas. |
| NFR-SEC-007 | File security | Files shall be private by default, validated by content as well as extension, and accessed through authorized, expiring links or an equivalent controlled mechanism. |
| NFR-SEC-008 | Payment security | Provider callbacks/webhooks shall be authenticated/verified, and payment processing shall be idempotent. |
| NFR-SEC-009 | Secret management | Database credentials, Google credentials, token-signing secrets, and payment credentials shall remain server-side and out of source control/client bundles. |
| NFR-SEC-010 | Transport | Deployed client/API and provider callbacks shall use HTTPS/TLS. |
| NFR-SEC-011 | Rate limiting | Authentication, password reset, upload initiation, and payment initiation endpoints shall have appropriate abuse/rate controls. |
| NFR-REL-001 | Reliability | Network/provider failures shall not cause the UI to display an unverified order/payment success state. |
| NFR-REL-002 | Consistency | Related order, payment, quotation, and audit writes shall use appropriate database transactions and idempotent processing. |
| NFR-REL-003 | Recovery | The deployed database and file storage shall have documented backup and recovery procedures before production launch. |
| NFR-PRF-001 | Performance | The project shall define and test response-time targets for catalogue, search, pricing, and order APIs under an agreed representative load before release. Numeric targets: TBD. |
| NFR-PRF-002 | Pagination | Catalogue, order history, quotation lists, and administration lists shall use bounded/paginated queries. |
| NFR-USE-001 | Feedback | Forms and workflows shall show validation errors, loading state, success confirmation, and recoverable failure messages. |
| NFR-USE-002 | Responsive web | The customer and Admin web interfaces shall work at the agreed supported desktop/tablet/mobile viewport sizes. Exact breakpoints: UI design decision. |
| NFR-MNT-001 | Maintainability | Backend business modules shall be separated from HTTP route/controller code and database access details. |
| NFR-MNT-002 | API contract | API request/response schemas and error formats shall be documented and version controlled. |
| NFR-COMP-001 | Client consistency | Web and Android shall use the same backend business rules and API contracts. |
| NFR-COMP-002 | Android support | Minimum Android OS version and supported device baseline shall be defined before Android release acceptance. |
| NFR-PRIV-001 | Privacy | Personal information and customer files shall be collected and retained only for documented business purposes; retention period and privacy notice require approval. |
| NFR-OBS-001 | Observability | Errors and security/business events shall be logged with correlation identifiers without logging secrets, passwords, full payment credentials, or unnecessary personal data. |

## 5. Business Rules

| ID | Rule | Status |
|---|---|---|
| BR-001 | Only active/published categories and offerings appear in the customer catalogue. | Required |
| BR-002 | The catalogue supports PRINT_PRODUCT and selected DESIGN_SERVICE offering types. | Proposed |
| BR-003 | Each offering has a route: DIRECT_ONLY, QUOTE_ONLY, or DIRECT_OR_QUOTE. | Proposed |
| BR-004 | A configuration without an applicable supported automatic pricing rule may use quotation only when the offering route is QUOTE_ONLY or DIRECT_OR_QUOTE. For DIRECT_ONLY offerings, an unpriceable configuration cannot be submitted as a direct order and must be blocked with a clear explanation. | Proposed |
| BR-005 | The backend validates configuration and calculates authoritative prices. | Required |
| BR-006 | A quotation request and an order are distinct records with distinct references. | Required |
| BR-007 | Issued quotation versions are immutable; a revision creates another version. | Proposed |
| BR-008 | Customer acceptance of a quotation requires a separate customer order confirmation before an order is created. | Proposed |
| BR-009 | An accepted quotation's price, currency, specification, and terms are carried into the order snapshot. | Required |
| BR-010 | An order requires Admin approval or rejection before payment under the proposed workflow. | Proposed |
| BR-011 | The payment arrangement is full payment or advance payment; the Admin sets the advance amount/percentage per order before the payment request. | Proposed |
| BR-012 | Production begins only after the required full payment or advance has been verified. | Proposed |
| BR-013 | Remaining balance becomes due when production is marked completed. | Proposed |
| BR-014 | Payment status is independent of order review and production status. | Required |
| BR-015 | Payment success is based on trusted provider verification, not client redirect. | Required |
| BR-016 | Provider events are processed idempotently. | Required |
| BR-017 | Historical quotation/order price and configuration snapshots are not silently changed by catalogue updates. | Required |
| BR-018 | Customers may access only their own protected records and files. | Required |
| BR-019 | Guests may browse/configure, but must authenticate to submit a quotation or order. | Proposed |
| BR-020 | MVP order contains one configured offering; multi-item cart is deferred. | Proposed |
| BR-021 | Production statuses are Not Started → In Production → Production Completed. | Proposed |
| BR-022 | CraftFlow tracks production only, not delivery or shipment. | Confirmed scope |
| BR-023 | MVP uses one Admin role with explicit server-side permission checks and audit events. | Proposed |
| BR-024 | Customer may request cancellation before approval; after approval, Admin review is required; no customer self-cancellation after production starts. | Proposed |
| BR-025 | Currency is assumed to be LKR for planning; business confirmation and provider verification are required. | Needs confirmation |
| BR-026 | Tax, discount, surcharge, currency conversion, file retention, refund, and quote-expiry period policies must be approved before related calculation/operation is finalized. | TBD |

## 6. External Interface Requirements

### 6.1 User Interfaces

- Customer web: registration/login, catalogue, search, product/service details, configurator, file upload, price review, quotation, order confirmation, payment, order history, production tracking, profile.
- Admin web: customer search, categories, offerings, options, pricing, quotation review/versions, order review, payment records, production updates, analytics, audit visibility as appropriate.
- Android customer application: equivalent supported customer workflows for the Android release.

### 6.2 Software Interfaces

- Google identity service for sign-in.
- Card payment gateway and its verification/webhook mechanism.
- Koko integration and its verification/callback mechanism.
- Private object storage for customer files.
- Email delivery service and Android push notification service, once selected.

Exact provider names, API versions, merchant setup, webhook contracts, and credentials are implementation dependencies and must be verified before integration work.

### 6.3 Communication Interfaces

Clients communicate with the backend through a versioned REST/JSON API. All deployed API and webhook endpoints use HTTPS. API versioning, authentication headers/cookies, CORS policy, and error format are documented in [05-system-architecture.md](05-system-architecture.md).

## 7. Data Requirements — Conceptual

The following are logical concepts, not a finalized Prisma schema:

- User, CustomerProfile, Admin MFA/credential state.
- Category, Offering, CustomizationOption, OptionValue/Rule.
- PricingRule and PriceCalculation.
- UploadedAsset and AssetAssociation.
- QuotationRequest, QuotationVersion, QuotationResponse/History.
- Order, OrderConfigurationSnapshot, OrderStatusHistory.
- Payment, PaymentAttempt, ProviderEvent, Refund/Adjustment record if approved.
- ProductionStatusHistory.
- Notification, NotificationPreference.
- AuditLog.

Field-level definitions, foreign keys, cardinalities, indexes, unique constraints, retention, and deletion rules belong in the later database design document.

## 8. Error Handling Requirements

The system shall handle and communicate at least:

- Invalid/duplicate registration or login data.
- Invalid/expired Google identity token.
- Suspended account or expired session.
- Inactive offering or unavailable option.
- Missing/invalid configuration values.
- Unsupported automatic pricing rule (offer quotation path).
- File type, file content, size, count, scan, or upload failure.
- Expired/superseded quotation version.
- Unauthorized order/quotation/file access.
- Order rejected or cancellation not permitted.
- Payment pending, failed, cancelled, duplicate callback, or provider verification failure.
- Invalid production status transition.
- Network/database/provider failure.

Customer-facing errors shall not expose stack traces, SQL/database details, secrets, provider credentials, or sensitive payment information. A failed notification must not reverse a successfully persisted business operation.

## 9. Acceptance and Verification Approach

Each Must requirement shall map to at least one test case before release. Examples:

| Requirement | Example verification |
|---|---|
| FR-CAT-008 | Create test offerings with each route and verify the customer sees only permitted actions. |
| FR-PRICE-004 | Configure an unsupported pricing case and verify the backend returns “quotation required” without accepting a client total. |
| FR-QUOTE-005 | Issue a quotation, revise it, and verify the previous version remains unchanged. |
| FR-QUOTE-007 | Attempt to accept an expired/superseded version and verify rejection. |
| FR-ORDER-006 | Verify only Admin can approve/reject and rejection reason is persisted. |
| FR-PAY-006/009 | Send an invalid provider callback and a duplicate valid callback; verify no false/duplicate payment is recorded. |
| FR-STATUS-005 | Attempt an invalid production transition and verify the API rejects it without changing the current state. |
| NFR-SEC-003/004 | Attempt cross-customer and non-Admin resource access; verify 403/404 policy is applied consistently. |
| FR-FILE-004/005 | Upload allowed and disallowed file contents and attempt unauthorized file access. |
| FR-ADMIN-012 | Reconcile dashboard figures with source order/payment records for a fixed test date range. |

The test plan should include unit tests for pricing/state transitions, integration tests for database/API workflows, authorization tests, payment sandbox tests, file security tests, and web/mobile end-to-end tests.

## 10. Scope Exclusions for MVP

- iOS application.
- Delivery/shipping/courier tracking.
- Multi-item cart/order.
- Fully arbitrary no-code customization and pricing formula builders.
- Advanced production planning/scheduling.
- Advanced BI/report builder and automated exports.
- Automated refunds unless separately approved and supported.
- Separate admin role groups; one Admin role is proposed initially.
- Inventory/warehouse/accounting/payroll functions.

## 11. Traceability

| Business capability | Relevant requirements | Workflow |
|---|---|---|
| Customer access | FR-AUTH-* | WF-AUTH-* |
| Catalogue/configuration | FR-CAT-*, FR-CUS-* | WF-CAT-001 |
| Files | FR-FILE-* | WF-FILE-001 |
| Pricing | FR-PRICE-* | WF-PRICE-001 |
| Quotations | FR-QUOTE-* | WF-QUOTE-001 to WF-QUOTE-003 |
| Orders | FR-ORDER-* | WF-ORDER-001 to WF-ORDER-003 |
| Payments | FR-PAY-* | WF-PAY-001 |
| Production | FR-STATUS-* | WF-PROD-001 |
| Administration | FR-ADMIN-* | WF-ADMIN-* |
| Mobile | FR-MOB-* | WF-MOB-001 |

## 12. Open Decisions and Assumptions Requiring Approval

| ID | Decision | Current recommendation/status |
|---|---|---|
| D-01 | Which exact product/service offerings launch, and which are PRINT_PRODUCT vs DESIGN_SERVICE? | Selected offering examples and catalogue list required |
| D-02 | Per-offering order route: direct only, quote only, or both? | Use all three route values; configure per offering |
| D-03 | Quote acceptance behaviour | Customer accepts, reviews order, then separately confirms |
| D-04 | Order approval/payment sequence | Admin approval first, then full/advance payment |
| D-05 | Advance payment | Admin sets a per-order amount or percentage; exact bounds/policy TBD |
| D-06 | Remaining balance due event | Production Completed proposed |
| D-07 | Currency, taxes, discounts, fees, rounding | LKR assumed; all financial policy must be confirmed |
| D-08 | MVP pricing | Fixed, quantity tiers, fixed option add-ons; examples needed per product |
| D-09 | Order/cart shape | One offering per order for MVP |
| D-10 | File types and limits | PDF/JPG/JPEG/PNG proposed; max size/count/retention TBD |
| D-11 | File storage/scanning provider | Private object storage and scan/quarantine recommended; provider TBD |
| D-12 | Quotation validity duration | Expiry field required; exact validity period TBD |
| D-13 | Cancellation/refunds | Pre-approval self-cancel; later cancellation Admin-reviewed; automated refunds out of scope |
| D-14 | Production states | Not Started → In Production → Production Completed |
| D-15 | Admin role structure | One Admin role for MVP; mandatory MFA proposed |
| D-16 | Notifications | In-app/email; Android push in mobile phase |
| D-17 | Analytics | Basic orders, order value, received payments, balance, and statuses |
| D-18 | Guest access | Browse/configure without login; login required to submit |
| D-19 | Release sequencing | Web first; Android next, using shared API |
| D-20 | Android minimum OS and supported browser baseline | Must be selected before release testing |
| D-21 | Card/Koko provider details | Verify merchant account, supported APIs, callbacks, currency, settlement, fees, and refunds |
| D-22 | Email verification and password reset policy | Password reset recommended; email verification requirement TBD |
| D-23 | Numeric performance targets, expected load, retention, and backup RPO/RTO | Must be defined before production launch |

---

**Revision 0.3:** Consolidated reviewer recommendations into proposed MVP requirements, separated confirmed scope from unapproved policies, added security/payment/file acceptance requirements, and aligned the SRS with the selected technology stack.
