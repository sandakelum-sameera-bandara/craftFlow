# CraftFlow — Use Cases and Business Rules

| Field | Details |
|---|---|
| Project | CraftFlow |
| Document ID | CF-DOC-007 |
| Version | 0.1 |
| Status | Draft — aligned with current project documentation; proposed business policies require owner approval |
| Created | 2026-12-02 |
| Last updated | 2026-12-02 |
| Related documents | [01-project-charter.md](01-project-charter.md), [02-srs.md](02-srs.md), [03-user-roles.md](03-user-roles.md), [04-user-workflows.md](04-user-workflows.md), [05-system-architecture.md](05-system-architecture.md), [06-database-design.md](06-database-design.md), [08-api-design.md](08-api-design.md), [09-requirement-traceability-matrix.md](09-requirement-traceability-matrix.md) |

> **Purpose:** Describe how each CraftFlow actor interacts with the system to achieve business goals, and consolidate the business rules that govern those interactions. This document complements the SRS and user workflows; it does not replace their detailed requirements or technical designs.
>
> **Approval note:** The Charter, SRS and workflow documents are drafts. A rule marked **Proposed** is not an approved business policy. A **TBD** rule must be resolved before the affected feature is finalized or accepted for release. The backend must enforce only approved rules and explicitly agreed technical safeguards.

---

## 1. Introduction

### 1.1 System purpose

CraftFlow is a custom printing and selected design-service ordering platform. Customers can discover catalogue offerings, configure supported requirements, upload artwork or reference files, request quotations or place eligible direct orders, pay an approved amount, and view production progress. Administrators manage catalogue information and the operational quotation, order, payment and production workflows.

The customer web application and the planned Android application use the same backend API and shared business rules. The backend is authoritative for identity, permissions, configuration validation, pricing, quotation and order state, payment verification, and production progress.

### 1.2 Scope covered by this document

This document covers the proposed initial CraftFlow release:

- Guest catalogue browsing and eligible offering configuration.
- Customer registration, authentication, profile management and account access.
- Product/service configuration and server-side price calculation.
- Private artwork/reference file upload and authorized access.
- Quotation request, administrator review, quotation issuance/versioning and customer response.
- Direct order submission and quotation-derived order confirmation.
- Administrator order approval/rejection and payment-term configuration.
- Full and advance payments through Card and Koko, subject to provider onboarding and integration verification.
- Payment reconciliation, order history and payment summaries.
- Production progress updates and customer visibility.
- Catalogue administration, customer operations, notifications and basic dashboard reporting.
- The planned Android customer journey using the same backend.

### 1.3 Out of scope

Unless subsequently approved through change control, the following are outside the initial release:

- iOS application.
- Delivery, dispatch, courier coordination, shipment tracking or live GPS tracking.
- Multi-vendor marketplace, supplier onboarding, inventory, warehouse or procurement management.
- Manufacturing-resource planning or machine scheduling.
- General-purpose no-code configuration or formula builder.
- Advanced BI/reporting suite.
- Automated refund orchestration.
- Separate operational Admin roles and teams.
- AI design generation or automatic artwork editing.

### 1.4 Requirement and rule language

| Term | Meaning |
|---|---|
| **Must / Shall** | Mandatory requirement within the stated release scope. |
| **Should** | Recommended capability; not automatically release-blocking. |
| **Proposed** | A recommended business rule or feature awaiting explicit owner approval. |
| **TBD** | An unresolved decision. Do not invent an implementation or acceptance value. |
| **Out of scope** | Not included in the current MVP baseline. |

### 1.5 Relationship to other documents

- The **SRS** (`02-srs.md`) is the source for detailed functional and non-functional requirement IDs.
- The **User Workflows** (`04-user-workflows.md`) describe the end-to-end process sequences and state transitions.
- The **User Roles and Permissions** document (`03-user-roles.md`) defines actor permissions and ownership boundaries.
- The **System Architecture**, **Database Design** and **API Design** documents describe the technical realization.
- The **Requirement Traceability Matrix** (`09-requirement-traceability-matrix.md`) links requirements to design elements and verification activities.

---

## 2. Actors

An actor is a person, role or external system that interacts with CraftFlow. A person may act as a Guest before authentication and as a Customer after authentication.

| Actor ID | Actor | Description and responsibility |
|---|---|---|
| ACT-01 | Guest | Unauthenticated visitor. Can browse active public catalogue information and configure eligible offerings where guest configuration is enabled. Cannot submit quotations or orders. |
| ACT-02 | Customer | Authenticated customer. Manages permitted profile details and may access only their own quotations, orders, payments, files and production history. |
| ACT-03 | Admin | Authenticated administrator. Manages catalogue and performs authorized quotation, order, payment-record and production operations. One all-purpose Admin role is proposed for the MVP. |
| ACT-04 | Google Identity Service | External identity provider used to authenticate a user through a verified Google identity token. |
| ACT-05 | Card Payment Provider | External payment service that processes Card payments and supplies a verifiable transaction result or notification. The exact provider is TBD. |
| ACT-06 | Koko Payment Provider | External payment service that processes Koko transactions and supplies a verifiable transaction result or notification. Integration details are TBD. |
| ACT-07 | Object Storage Service | External service used to store private uploaded artwork and reference files. |
| ACT-08 | Notification/Email Service | External service used to deliver configured transactional email or other notifications. Provider selection is TBD. |

**Production staff:** Production staff are business stakeholders, but a separate Production Staff role is not part of the proposed MVP role model. Under the current proposal, an authorized Admin updates production progress. A separate role requires a business decision and permission design.

---

## 3. Use Case Model

### 3.1 Use case diagram

```mermaid
flowchart LR
    Guest([Guest])
    Customer([Customer])
    Admin([Admin])
    Google([Google Identity Service])
    Card([Card Payment Provider])
    Koko([Koko Payment Provider])
    Storage([Private Object Storage])
    Notify([Notification / Email Service])

    subgraph CraftFlow[CraftFlow System]
      UC1((Browse / Search Catalogue))
      UC2((Configure Offering))
      UC3((Calculate Indicative Price))
      UC4((Register / Authenticate))
      UC5((Manage Profile))
      UC6((Upload / Access Files))
      UC7((Submit Quotation Request))
      UC8((Review Quotation Request))
      UC9((Issue / Revise Quotation))
      UC10((Respond to Quotation))
      UC11((Confirm Quotation Order))
      UC12((Submit Direct Order))
      UC13((Review / Decide Order))
      UC14((Set Payment Terms))
      UC15((Initiate Payment))
      UC16((Verify / Reconcile Payment))
      UC17((View Orders / Payments))
      UC18((Update Production Progress))
      UC19((View Production Progress))
      UC20((Request Cancellation))
      UC21((Manage Catalogue / Pricing))
      UC22((Manage Customer Account))
      UC23((View Dashboard))
      UC24((Receive Notifications))
    end

    Guest --> UC1
    Guest --> UC2
    Guest --> UC3
    Guest --> UC4
    Customer --> UC1
    Customer --> UC2
    Customer --> UC3
    Customer --> UC4
    Customer --> UC5
    Customer --> UC6
    Customer --> UC7
    Customer --> UC10
    Customer --> UC11
    Customer --> UC12
    Customer --> UC15
    Customer --> UC17
    Customer --> UC19
    Customer --> UC20
    Admin --> UC6
    Admin --> UC8
    Admin --> UC9
    Admin --> UC13
    Admin --> UC14
    Admin --> UC16
    Admin --> UC17
    Admin --> UC18
    Admin --> UC21
    Admin --> UC22
    Admin --> UC23
    Google --> UC4
    Card --> UC15
    Card --> UC16
    Koko --> UC15
    Koko --> UC16
    Storage --> UC6
    Notify --> UC24
```

*The diagram is a logical view. It does not imply that every use case already has a fully specified API endpoint or that every proposed rule has been approved.*

### 3.2 Use case catalogue

| Use case ID | Use case | Primary actor(s) | Related workflow(s) |
|---|---|---|---|
| UC-001 | Browse, search and filter catalogue | Guest, Customer | WF-CAT-001 |
| UC-002 | Configure an offering and check route eligibility | Guest, Customer | WF-CAT-001 |
| UC-003 | Calculate an indicative price | Guest, Customer | WF-PRICE-001 |
| UC-004 | Register a customer account | Guest | WF-AUTH-001 |
| UC-005 | Log in and authenticate | Guest, Customer; Google Identity Service | WF-AUTH-002 |
| UC-006 | Log out and manage profile | Customer | Account/profile flow; WF-AUTH-002 |
| UC-007 | Upload and access artwork/reference files | Customer, Admin; Object Storage Service | WF-FILE-001 |
| UC-008 | Submit a quotation request | Customer | WF-QUOTE-001 |
| UC-009 | Review a quotation request | Admin | WF-QUOTE-002 |
| UC-010 | Issue or revise a quotation | Admin | WF-QUOTE-002 |
| UC-011 | Respond to an issued quotation | Customer | WF-QUOTE-003 |
| UC-012 | Confirm an order from an accepted quotation | Customer | WF-QUOTE-003 |
| UC-013 | Submit a direct order | Customer | WF-ORDER-001 |
| UC-014 | Review, approve or reject an order | Admin | WF-ORDER-001, WF-ORDER-002 |
| UC-015 | Set full/advance payment terms | Admin | WF-ORDER-002 |
| UC-016 | Initiate a payment | Customer; Card/Koko provider | WF-PAY-001 |
| UC-017 | Verify and reconcile a payment | Card/Koko provider; backend, Admin where reconciliation is permitted | WF-PAY-001, WF-ADMIN-002 |
| UC-018 | View order and payment information | Customer, Admin | WF-ADMIN-002 |
| UC-019 | Update production progress | Admin | WF-PROD-001 |
| UC-020 | View production progress | Customer | WF-PROD-001 |
| UC-021 | Request order cancellation | Customer; Admin for review | WF-ORDER-003 |
| UC-022 | Manage catalogue, options and pricing | Admin | WF-ADMIN-001 |
| UC-023 | Manage customer account information | Admin | Customer administration; WF-ADMIN-002 (where relevant) |
| UC-024 | View the operational dashboard | Admin | WF-ADMIN-002 |
| UC-025 | Receive business notifications | Customer; Notification/Email Service | WF-QUOTE-002, WF-ORDER-001, WF-PROD-001 |
| UC-026 | Use customer functionality through Android | Customer | WF-MOB-001 |

---

## 4. Detailed Use Cases

### UC-001 — Browse, Search and Filter Catalogue

| Attribute | Description |
|---|---|
| Primary actors | Guest, Customer |
| Goal | Discover active categories and published offerings. |
| Preconditions | CraftFlow catalogue is available. No authentication is required. |
| Trigger | User opens the storefront, category page or search interface. |
| Related requirements | FR-CAT-001 to FR-CAT-007, FR-CAT-010; NFR-PRF-002, NFR-USE-001, NFR-USE-002 |
| Related business rules | BR-001, BR-019 |
| Main data | Category, Product/Offering |

**Main flow**

1. User opens the catalogue.
2. Client requests active categories and published offerings from the backend.
3. Backend returns only records eligible for public display.
4. User browses categories or enters a search term.
5. User optionally applies supported filters, sorting or pagination.
6. Backend validates query parameters and returns a bounded result set.
7. Client displays the results and allows the user to open an offering.

**Alternative and exception flows**

- No matching results: show an empty-result message and allow the user to change the search or filters.
- Invalid filter or pagination value: return a validation error; do not run an unbounded query.
- Inactive category or unpublished offering: do not expose it through public catalogue endpoints.
- Network or server failure: show a recoverable error; do not display stale data as newly confirmed data.

**Postconditions**

- No business transaction is created.
- The user can proceed to configure an eligible offering.

---

### UC-002 — Configure an Offering and Check Route Eligibility

| Attribute | Description |
|---|---|
| Primary actors | Guest, Customer |
| Goal | Select valid customization values and determine which next action is allowed. |
| Preconditions | Offering is active/published; configuration is available. |
| Trigger | User opens an offering and selects Configure. |
| Related requirements | FR-CAT-008 to FR-CAT-010, FR-CUS-001 to FR-CUS-007, FR-PRICE-004, FR-PRICE-005 |
| Related business rules | BR-002 to BR-005, BR-019, BR-020 |
| Main data | Product/Offering, Option, OptionValue, ProductOption, pricing configuration |

**Main flow**

1. User opens an active offering.
2. Backend returns the offering's active configuration fields, allowed values, required indicators and permitted customer actions.
3. User supplies values and quantity where applicable.
4. Client sends the selected configuration to the backend.
5. Backend checks offering availability, allowed options, value membership, required fields, configured dependencies and quantity limits.
6. Backend determines whether a supported automatic pricing rule applies.
7. Backend determines the available transaction route from the offering's configured route and priceability result.
8. Client displays the permitted next action.

**Route decision**

| Offering route | Configuration priceable automatically? | Permitted result |
|---|---:|---|
| DIRECT_ONLY | Yes | Direct order can be offered. |
| DIRECT_ONLY | No | Block direct submission and explain that this configuration cannot be ordered through the direct route. Do not silently create a quotation request. |
| QUOTE_ONLY | Yes or No | Quotation request only. An indicative price, if returned, does not change the quote-only route. |
| DIRECT_OR_QUOTE | Yes | Customer may choose direct order or quotation request. |
| DIRECT_OR_QUOTE | No | Quotation request is the applicable route. |

**Alternative and exception flows**

- Offering or option becomes inactive: reject the configuration and ask the user to refresh the offering.
- Required option is missing or value is invalid: return field-level validation details.
- Quantity is outside configured limits: reject and explain the allowed range.
- Configuration is not supported: do not accept an invented or client-only value; return a clear unsupported-configuration result.
- Guest attempts submission: allow continued browsing/configuration but require authentication before creating a quotation or order.

**Postconditions**

- No quotation or order is created by configuration alone.
- Validated configuration may be passed to price calculation, quotation submission or direct-order submission.

---

### UC-003 — Calculate an Indicative Price

| Attribute | Description |
|---|---|
| Primary actors | Guest, Customer |
| Goal | Obtain a backend-calculated price for a supported configuration. |
| Preconditions | Offering is active and configuration data has been submitted. |
| Trigger | User requests a price or changes a price-affecting option/quantity. |
| Related requirements | FR-PRICE-001 to FR-PRICE-010 |
| Related business rules | BR-004, BR-005, BR-009, BR-017, BR-025, BR-026 |
| Main data | Product/Offering, ProductOption, OptionValue, pricing rules, currency/rounding policy |

**Main flow**

1. Client submits the offering identifier, selected configuration and quantity.
2. Backend loads current active offering, option and pricing information.
3. Backend validates the configuration and quantity.
4. Backend applies an enabled pricing model: fixed price, quantity tier or fixed option add-on, once these proposed models are approved and configured.
5. Backend calculates a price breakdown and returns the amount, currency and relevant pricing/version information.
6. Client displays the returned result as an indicative price.
7. When a price-affecting value changes, the client requests a new calculation.

**Alternative and exception flows**

- No supported rule applies: return a structured `QUOTE_REQUIRED` result; do not invent a price or accept a client-supplied total.
- Configuration is invalid or stale: return validation details and do not calculate a payable amount.
- Currency or rounding policy has not been approved: pricing cannot be finalized for release; retain the decision as blocked/TBD.
- Price changes before direct-order submission: backend recalculates. If the amount materially differs from the amount the customer reviewed, require the customer to review and confirm the updated amount before submission.

**Postconditions**

- No payment or order is created.
- The returned value is not a guarantee that the offering permits direct ordering.

---

### UC-004 — Register a Customer Account

| Attribute | Description |
|---|---|
| Primary actor | Guest |
| Goal | Create a customer account. |
| Preconditions | User is not authenticated; approved registration fields and policy are configured. |
| Trigger | Guest submits the registration form. |
| Related requirements | FR-AUTH-001, FR-AUTH-002, FR-AUTH-009, NFR-SEC-001, NFR-SEC-006 |
| Related business rules | BR-018, BR-023 |
| Main data | User |

**Main flow**

1. Guest opens registration.
2. Guest enters the fields required by the approved registration policy.
3. Client performs basic usability validation.
4. Backend validates all fields, checks account uniqueness and applies registration controls.
5. Backend creates the account with the `CUSTOMER` role by default.
6. If email verification is required by the approved policy, the system initiates verification and applies the required restrictions until verification succeeds.
7. Backend establishes a session according to the approved authentication design, or asks the user to verify/sign in if required.
8. Client displays the result.

**Alternative and exception flows**

- Email already exists: show a safe message without disclosing another account's private information.
- Invalid or missing data: return field-level errors.
- Verification delivery fails: do not mark the account as verified; allow a safe retry.
- Database or service failure: do not report successful registration unless account creation is committed.
- Attempt to submit an Admin role or privilege: ignore/reject the privilege request; public registration must never grant Admin access.

**Postconditions**

- A customer account exists only if the creation transaction succeeds.
- Public registration cannot grant administrative privileges.

---

### UC-005 — Log In and Authenticate

| Attribute | Description |
|---|---|
| Primary actors | Guest, Customer; Google Identity Service |
| Goal | Establish an authenticated CraftFlow session. |
| Preconditions | User has an account or is eligible to create one through the Google sign-in policy. |
| Trigger | User submits email/password or chooses Google sign-in. |
| Related requirements | FR-AUTH-003 to FR-AUTH-005, FR-AUTH-009, FR-AUTH-010, NFR-SEC-001, NFR-SEC-002, NFR-SEC-009, NFR-SEC-010 |
| Related business rules | BR-018, BR-023 |
| Main data | User, session/refresh credential, Admin MFA state where applicable |

**Email/password flow**

1. User enters email and password.
2. Backend validates the request and applies rate limits.
3. Backend verifies the password against its stored hash.
4. Backend checks account active/suspended state.
5. Backend establishes an access session and refresh/revocation mechanism.
6. Client stores credentials only in the approved secure storage mechanism and displays the authenticated experience.

**Google authentication flow**

1. User selects Google sign-in.
2. Client obtains an identity token through the approved Google flow.
3. Client sends the token to CraftFlow.
4. Backend verifies token signature, issuer, audience, expiry and required claims.
5. Backend resolves or creates the customer account using the approved account-linking policy.
6. Backend establishes a CraftFlow session.

**Alternative and exception flows**

- Invalid credentials: return a generic authentication error and do not reveal which credential was incorrect.
- Expired/invalid Google token: reject authentication.
- Existing account cannot be safely linked: do not merge accounts without the approved verified-email/linking policy.
- Suspended account: deny protected access even if the client has an unexpired token.
- Admin login: require the configured MFA step if the proposed mandatory Admin MFA policy is approved.
- Rate limit or provider/network failure: return a safe, recoverable failure.

**Postconditions**

- A valid authenticated session exists only after successful backend verification.
- User identity and role are derived from trusted server-side account data, not from a client-supplied role or user ID.

---

### UC-006 — Log Out and Manage Profile

| Attribute | Description |
|---|---|
| Primary actor | Customer |
| Goal | End the current session and manage permitted profile fields. |
| Preconditions | User is authenticated. |
| Trigger | Customer selects Logout, View Profile or Edit Profile. |
| Related requirements | FR-AUTH-005, FR-AUTH-006; NFR-SEC-002, NFR-USE-001 |
| Related business rules | BR-018 |
| Main data | User, session/refresh credential |

**Main flow**

1. Customer opens profile settings or selects Logout.
2. For profile updates, the client submits only permitted fields.
3. Backend validates the request and updates permitted profile data.
4. Backend returns the saved profile information.
5. For logout, backend invalidates/revokes the applicable refresh credential or server-side session.
6. Client clears locally stored credentials and returns to the public experience.

**Alternative and exception flows**

- Attempt to change protected fields such as role or account ownership: reject the change.
- Expired session: require authentication again.
- Logout service unavailable: client must still clear local credentials, while the server-side revocation limitation is handled according to the approved session design.

**Postconditions**

- Profile changes are saved only after backend validation.
- The logged-out client no longer uses the invalidated credential.

---

### UC-007 — Upload and Access Artwork/Reference Files

| Attribute | Description |
|---|---|
| Primary actors | Customer, Admin; Object Storage Service |
| Goal | Store and retrieve files securely for a related quotation or order. |
| Preconditions | Customer is authenticated for upload; a valid transaction/draft association or upload context exists. Admin access is limited to files needed for authorized business operations. |
| Trigger | User selects a file to attach or opens an authorized file. |
| Related requirements | FR-FILE-001 to FR-FILE-008, NFR-SEC-003, NFR-SEC-004, NFR-SEC-007, NFR-PRIV-001 |
| Related business rules | BR-018, BR-026 |
| Main data | ArtworkFile metadata, quotation/order item association, private object storage |

**Upload flow**

1. Customer selects one or more files.
2. Client displays basic filename and metadata.
3. Client requests an upload authorization or submits the file through the approved upload flow.
4. Backend verifies identity, transaction context, ownership, file count and configured size constraints.
5. Backend validates extension, declared MIME type and detected content; it applies quarantine/scanning policy when configured.
6. Backend or the approved controlled upload mechanism stores the file in private object storage.
7. Backend records metadata and associates the file with the intended customer and quotation/order item context.
8. Backend confirms attachment only when the file is stored and accepted under the applicable security policy.

**Access/download flow**

1. User requests a file or file metadata.
2. Backend checks that the file record exists and is associated with the user's own transaction, or that the Admin has a legitimate permission to access the linked business record.
3. Backend issues a short-lived access mechanism or streams the file through an authorized endpoint.
4. Client displays or downloads the file.

**Alternative and exception flows**

- Unsupported extension, MIME type or detected content: reject the file.
- File exceeds the configured per-file, total transaction or count limit: reject and return the applicable limit.
- File is corrupted, quarantined or fails scanning: do not make it available to operational users until the security decision is resolved.
- Upload interrupted or storage unavailable: report failure; do not create a successful attachment record for a missing object.
- Customer attempts to access another customer's file: deny access without revealing private file details.
- File deletion requested while referenced by a quotation/order: prevent unsafe deletion or apply the approved retention/deactivation policy.

**Postconditions**

- Accepted file content resides in private object storage; PostgreSQL contains metadata and a storage reference.
- Access remains subject to ownership/permission checks.

---

### UC-008 — Submit a Quotation Request

| Attribute | Description |
|---|---|
| Primary actor | Customer |
| Goal | Submit a valid request for a formal quotation. |
| Preconditions | Customer is authenticated; offering is active; its route permits quotation; configuration is valid; required files/details are available. |
| Trigger | Customer selects Request Quotation and submits the review screen. |
| Related requirements | FR-AUTH-008, FR-CAT-008 to FR-CAT-009, FR-CUS-003, FR-CUS-005, FR-QUOTE-001 to FR-QUOTE-003, FR-QUOTE-008, FR-FILE-001, FR-ORDER-004 |
| Related business rules | BR-003 to BR-006, BR-018 to BR-020 |
| Main data | Quotation, QuotationItem, User, Product/Offering, ArtworkFile |

**Main flow**

1. Customer chooses Request Quotation for a configured offering.
2. Client displays the offering, selected configuration, quantity, contact details and attached files for review.
3. Customer submits the request.
4. Backend derives customer identity from the authenticated session.
5. Backend revalidates offering status, quote-route eligibility, option values, quantity, required details and file ownership/association.
6. Backend creates a quotation request with a unique reference, submission snapshot, initial status and timestamp.
7. Backend commits the request and returns its reference and current status.
8. The request becomes available in the authorized Admin quotation queue.

**Alternative and exception flows**

- Guest submission: require login/registration and preserve only safely resumable, non-sensitive draft information if that capability is implemented.
- Offering route does not permit quotation: reject submission.
- Offering/options become inactive or configuration changes: reject and ask the customer to refresh/reconfigure.
- Required details or file is missing: return validation errors.
- Duplicate retry: use an idempotency or duplicate-submission control so retries do not create unintended duplicate requests.
- Storage or database failure: do not report a completed request.

**MVP cardinality note**

The Project Charter's proposed MVP limits an order to one configured offering, while the current database and API drafts allow multiple quotation items. The approved request cardinality must be confirmed and made consistent before implementation. Until then, this use case models one configured offering as the intended Charter workflow and records multi-item support as an unresolved design inconsistency.

**Postconditions**

- A quotation request exists with a unique reference and immutable submission details.
- No order or payment is created at this stage.

---

### UC-009 — Review a Quotation Request

| Attribute | Description |
|---|---|
| Primary actor | Admin |
| Goal | Inspect a customer's requirements and determine whether a quotation can be prepared. |
| Preconditions | Admin is authenticated and authorized; a quotation request exists and is reviewable. |
| Trigger | Admin opens the quotation queue or a specific request. |
| Related requirements | FR-QUOTE-003, FR-QUOTE-008, FR-ADMIN-001, FR-ADMIN-007, FR-ADMIN-013, NFR-SEC-003, NFR-OBS-001 |
| Related business rules | BR-006, BR-018, BR-023 |
| Main data | Quotation, QuotationItem, ArtworkFile, User, audit event |

**Main flow**

1. Admin opens the quotation queue.
2. Backend verifies Admin authentication and permission.
3. Backend returns permitted quotation requests using bounded/paginated queries.
4. Admin opens a request and reviews its specification, selected options, quantity, contact details and linked files.
5. Admin determines whether sufficient information exists to prepare a quotation.
6. Admin proceeds to quotation issuance or seeks clarification using the communication method approved for the release.
7. Relevant review actions are recorded where required by the audit policy.

**Alternative and exception flows**

- Admin lacks permission or required MFA: deny access.
- Request is already closed, declined or otherwise not reviewable: display its current state and prevent an invalid action.
- File is quarantined or unavailable: do not treat the file as approved production artwork; request a safe replacement or clarification.
- Required details are missing: keep the request in the appropriate review/clarification state; do not issue an incomplete quotation.

**Postconditions**

- Admin has reviewed the request.
- No official quotation version is created unless the Admin completes UC-010.

---

### UC-010 — Issue or Revise a Quotation

| Attribute | Description |
|---|---|
| Primary actor | Admin |
| Goal | Issue formal commercial terms or create a revised quotation version. |
| Preconditions | Admin is authorized; quotation request is reviewable; required price, currency, scope, terms and expiry information are available. |
| Trigger | Admin selects Issue Quotation or creates a revision. |
| Related requirements | FR-QUOTE-004, FR-QUOTE-005, FR-QUOTE-008, FR-QUOTE-011, FR-ADMIN-007, FR-ADMIN-013 |
| Related business rules | BR-006, BR-007, BR-017, BR-025, BR-026 |
| Main data | Quotation, QuotationItem, quotation-version/history data, audit event |

**Main flow**

1. Admin opens a reviewed quotation request.
2. Admin enters the quoted amount, currency, scope/configuration, assumptions, terms and expiry date.
3. Backend validates required commercial fields and approved financial policies.
4. Backend creates a new immutable issued quotation version, including issuer and issue timestamp.
5. Backend sets the new version as the current version and marks any replaced version as superseded according to the approved lifecycle.
6. Backend records an audit event.
7. System creates a customer notification through the configured channel.
8. Customer can view the issued quotation.

**Revision flow**

1. Admin opens a request for which a revision is allowed.
2. Admin prepares updated commercial terms.
3. Backend creates a new version rather than overwriting a previously issued version.
4. Previous versions remain available in history but cannot be accepted once superseded.
5. System notifies the customer of the new version.

**Alternative and exception flows**

- Missing expiry or unresolved validity policy: do not issue until the required rule is approved and the date is valid.
- Missing currency, tax, discount, fee or rounding policy: do not silently assume a final commercial amount; seek owner approval.
- Admin permission failure: deny issuance.
- Concurrent issuance/revision: prevent two conflicting versions from both being current.
- Notification delivery failure: preserve the committed quotation version; record/retry notification separately.

**Postconditions**

- A new issued quotation version exists and is immutable.
- A revision does not erase earlier issued terms.

---

### UC-011 — Respond to an Issued Quotation

| Attribute | Description |
|---|---|
| Primary actor | Customer |
| Goal | Accept, decline or request a revision to the current quotation version. |
| Preconditions | Customer is authenticated, owns the quotation request, and a current issued version exists and has not expired. |
| Trigger | Customer opens an issued quotation and selects a response. |
| Related requirements | FR-QUOTE-005 to FR-QUOTE-008, FR-QUOTE-010 |
| Related business rules | BR-007 to BR-009, BR-018, BR-026 |
| Main data | Quotation, quotation version/history, customer response record |

**Main flow**

1. Customer opens their quotation.
2. Backend verifies ownership and returns the current issued version, terms, scope, price, currency and expiry.
3. Customer selects Accept, Decline or Request Revision.
4. Backend verifies that the version is current, unexpired and eligible for a response.
5. Backend records the response, actor and timestamp.
6. For Decline, the request moves to its declined outcome.
7. For Request Revision, the request returns to Admin review; the issued version remains in history.
8. For Accept, the system records acceptance and presents the separate order review/confirmation step described in UC-012.

**Alternative and exception flows**

- Expired version: reject the response and show that a new quotation is required.
- Superseded version: reject the response; the customer must review the current version.
- Already responded or no longer eligible: return the current state without duplicating the response.
- Customer does not proceed to order confirmation: retain the accepted quotation; do not create an order.
- Concurrent responses: accept at most one valid response for the current version/state.

**Postconditions**

- A valid response is recorded.
- Acceptance alone does not create an order under the proposed separate-confirmation workflow.

---

### UC-012 — Confirm an Order from an Accepted Quotation

| Attribute | Description |
|---|---|
| Primary actor | Customer |
| Goal | Explicitly confirm order creation using an accepted quotation's agreed terms. |
| Preconditions | Customer owns the quotation; a current valid version has been accepted; quotation remains eligible for order confirmation. |
| Trigger | Customer reviews the accepted quotation's order summary and selects Confirm Order. |
| Related requirements | FR-QUOTE-009, FR-QUOTE-010, FR-ORDER-002, FR-ORDER-003, FR-ORDER-005 |
| Related business rules | BR-006 to BR-009, BR-017, BR-020 |
| Main data | Quotation, quotation version/items, Order, OrderItem, audit/history |

**Main flow**

1. System displays the accepted quotation's agreed configuration, quantity, price, currency and terms.
2. Customer reviews the order summary.
3. Customer explicitly confirms order creation.
4. Backend verifies ownership, acceptance, validity and absence of an existing order for the same quotation.
5. Backend starts a database transaction.
6. Backend creates the order and copies the accepted commercial and configuration snapshot into its order item record(s).
7. Backend links the order to the accepted quotation/version and updates the quotation/order lifecycle state as designed.
8. Database uniqueness and transactional checks prevent a second order from being created from the same quotation.
9. Transaction commits and the customer receives the order reference and submitted/review status.

**Alternative and exception flows**

- Customer does not confirm: no order is created.
- Quotation is expired, superseded, withdrawn or otherwise ineligible: block confirmation.
- Order already exists for the quotation: return the existing order or a conflict response; do not create a duplicate.
- Product catalogue or price has changed: use the accepted quotation snapshot; do not silently recalculate agreed commercial terms.
- Transaction fails: roll back order creation and quotation state changes together.

**Postconditions**

- Exactly one order at most is associated with the accepted quotation.
- The order preserves the accepted quotation terms.
- The order is not automatically approved, paid or in production.

---

### UC-013 — Submit a Direct Order

| Attribute | Description |
|---|---|
| Primary actor | Customer |
| Goal | Submit an eligible, automatically priceable offering directly for Admin review. |
| Preconditions | Customer is authenticated; offering is active; route permits direct order; configuration is valid and automatically priceable. |
| Trigger | Customer reviews the validated configuration and selects Place Order. |
| Related requirements | FR-AUTH-008, FR-CAT-008, FR-CAT-009, FR-CUS-003, FR-CUS-005, FR-PRICE-001, FR-PRICE-005 to FR-PRICE-007, FR-ORDER-001, FR-ORDER-003 to FR-ORDER-008 |
| Related business rules | BR-003 to BR-006, BR-010, BR-017 to BR-020 |
| Main data | User, Product/Offering, Order, OrderItem, ArtworkFile, pricing snapshot |

**Main flow**

1. Customer reviews the configured offering and server-calculated price.
2. Customer confirms the order details and submits.
3. Backend derives customer identity from the authenticated session.
4. Backend revalidates offering status, direct-order route, configuration, quantity, files and current pricing rules.
5. Backend calculates the authoritative total and compares it with the terms the customer reviewed.
6. If confirmation remains valid, backend creates an order with a unique reference and immutable commercial/configuration snapshot.
7. Backend sets the order to the initial review state.
8. Customer receives confirmation that the order was submitted for review, not that it was approved or production has started.

**Alternative and exception flows**

- Offering is quote-only: reject direct-order submission and provide the quotation action.
- Configuration is not automatically priceable: block direct submission according to the configured route.
- Offering/options become inactive or invalid: reject and ask the customer to refresh.
- Price materially changes since the customer reviewed it: return the updated terms and require renewed customer confirmation.
- Duplicate submission/retry: prevent unintended duplicate orders using an idempotency or equivalent duplicate-submission control.
- Customer is not authenticated: require login.

**Postconditions**

- A direct order is created in a submitted/review state.
- No payment or production start occurs until the required approval and payment conditions are met.

---

### UC-014 — Review, Approve or Reject an Order

| Attribute | Description |
|---|---|
| Primary actor | Admin |
| Goal | Decide whether a submitted order is accepted for fulfilment. |
| Preconditions | Admin is authenticated and authorized; order is in a reviewable state. |
| Trigger | Admin opens the order queue and selects an order. |
| Related requirements | FR-ORDER-006, FR-ORDER-007, FR-ADMIN-001, FR-ADMIN-008, FR-ADMIN-013 |
| Related business rules | BR-010, BR-014, BR-018, BR-023 |
| Main data | Order, OrderItem, ArtworkFile, order status history, audit event |

**Main flow**

1. Admin opens the order review queue.
2. Backend verifies Admin access and returns authorized reviewable orders.
3. Admin reviews customer details, configuration, attached files, agreed price and operational feasibility.
4. Admin selects Approve or Reject.
5. If Reject, Admin enters a reason.
6. Backend verifies that the order remains reviewable and that the decision is valid.
7. Backend records the decision, actor, timestamp and rejection reason where applicable.
8. On approval, the backend freezes the accepted commercial snapshot and makes the order eligible for payment-term configuration.
9. System notifies the customer of the decision through configured channels.

**Alternative and exception flows**

- Admin lacks permission: deny the action.
- Another Admin has already decided: reject the stale update and show the current state.
- Rejection reason is missing where required: reject the request with validation feedback.
- Order is cancelled or otherwise not reviewable: prevent approval/rejection.
- Notification delivery fails: retain the committed order decision and retry notification separately.

**Postconditions**

- The order is Approved or Rejected with the relevant history.
- An approved order may proceed to UC-015.
- A rejected order cannot proceed to payment/production under the proposed workflow.

---

### UC-015 — Set Full/Advance Payment Terms

| Attribute | Description |
|---|---|
| Primary actor | Admin |
| Goal | Define the amount due before production and the later balance for an approved order. |
| Preconditions | Order is approved; Admin is authorized; an approved payment policy is available. |
| Trigger | Admin opens payment arrangement for an approved order. |
| Related requirements | FR-PAY-001, FR-PAY-003 to FR-PAY-005, FR-ADMIN-008, FR-ADMIN-010 |
| Related business rules | BR-010 to BR-014, BR-025, BR-026 |
| Main data | Order, payment arrangement/terms snapshot, Payment |

**Main flow**

1. Admin opens an approved order.
2. System displays the approved order total and applicable currency.
3. Admin chooses full payment or advance payment.
4. For an advance, Admin enters the amount or percentage within the approved policy limits.
5. Backend validates amount, currency, precision, total and outstanding balance.
6. Backend stores a snapshot of the payment arrangement, amount due now, total payable and remaining balance.
7. Customer receives payment instructions.

**Alternative and exception flows**

- Order is not approved: payment terms cannot be configured for customer payment.
- Advance amount is missing, negative, exceeds total or violates approved bounds: reject the configuration.
- Currency/rounding/advance bounds are unresolved: do not finalize the payment arrangement for production use.
- Terms have already been used in a payment attempt: changes must follow an explicit amendment/audit policy and must not silently rewrite historical payment terms.

**Postconditions**

- The order has a recorded payment arrangement.
- A positive amount due may be paid through UC-016.

---

### UC-016 — Initiate a Payment

| Attribute | Description |
|---|---|
| Primary actor | Customer; Card Payment Provider or Koko Payment Provider |
| Goal | Pay the amount currently due on an approved order. |
| Preconditions | Customer owns the order; order is approved; payment terms are saved; positive amount is due; provider is available for the transaction. |
| Trigger | Customer selects Pay and chooses Card or Koko. |
| Related requirements | FR-PAY-001 to FR-PAY-005, FR-PAY-008, FR-PAY-010, FR-PAY-014, FR-PAY-015, NFR-SEC-008 to NFR-SEC-010, NFR-REL-001, NFR-REL-002 |
| Related business rules | BR-010 to BR-016, BR-018, BR-025, BR-026 |
| Main data | Order, Payment/payment attempt, provider reference, payment terms snapshot |

**Main flow**

1. Customer opens the payment summary for their approved order.
2. Backend returns order total, payment arrangement, amount due now, verified amount paid and outstanding balance.
3. Customer selects Card or Koko.
4. Backend rechecks ownership, order approval, amount due, provider eligibility and payment terms.
5. Backend creates a payment attempt with a unique internal reference and idempotency protection.
6. Backend initiates the provider checkout/authorization operation.
7. Customer completes the provider flow.
8. Client displays a pending/processing state while authoritative verification is outstanding.

**Alternative and exception flows**

- Order is not approved or no amount is due: reject initiation.
- Customer selects a provider unavailable for the transaction: explain the unavailability and do not create a false successful payment.
- Provider initiation fails or times out: retain a correctly identified failed/pending attempt as appropriate; allow a safe retry.
- Customer returns through a success redirect without provider verification: do not mark the payment successful.
- Customer attempts to pay more than the outstanding amount: reject or constrain the amount according to the approved payment policy.

**Postconditions**

- A payment attempt is recorded.
- The payment is not treated as successful until UC-017 verifies the provider result.

---

### UC-017 — Verify and Reconcile a Payment

| Attribute | Description |
|---|---|
| Primary actors | Card Payment Provider, Koko Payment Provider; backend; Admin for approved manual reconciliation |
| Goal | Record only trustworthy payment outcomes and maintain a correct paid total/balance. |
| Preconditions | A payment attempt exists or a provider transaction can be securely matched to an internal order/payment reference. |
| Trigger | Provider sends a signed notification/webhook, backend performs provider verification, or an authorized reconciliation operation is initiated. |
| Related requirements | FR-PAY-006 to FR-PAY-010, FR-PAY-014 to FR-PAY-016, FR-ADMIN-010, FR-ADMIN-013, NFR-SEC-008, NFR-REL-002 |
| Related business rules | BR-014 to BR-016, BR-018, BR-023, BR-025 |
| Main data | Payment, provider event/reference, Order, payment history, audit event |

**Main flow**

1. Backend receives a provider callback or initiates a server-side verification request.
2. Backend verifies the callback signature/authenticity or retrieves the transaction outcome through the provider's trusted verification mechanism.
3. Backend matches provider transaction reference, internal payment reference, order, amount and currency.
4. Backend checks whether the provider event/transaction has already been processed.
5. Backend starts a database transaction and applies the verified outcome idempotently.
6. Backend updates the payment record and recalculates verified paid total and outstanding balance.
7. Backend commits the payment and related audit/reconciliation records.
8. Client/admin views reflect the backend-confirmed state.

**Alternative and exception flows**

- Invalid signature or unverifiable provider result: do not mark payment successful; retain an investigation/pending state as applicable.
- Amount, currency, transaction reference or order mismatch: reject automatic reconciliation and flag for investigation.
- Duplicate callback: return a safe acknowledgement where appropriate but do not count the payment again.
- Provider reports pending, failed or cancelled: record the corresponding state without marking the order fully paid.
- Database failure: roll back the state update; allow provider retry or reconciliation without double counting.
- Manual reconciliation: only an explicitly authorized, auditable procedure may record an externally verified payment; an Admin must not rely solely on a customer screenshot or browser redirect.

**Postconditions**

- Verified payments are counted once.
- Payment state remains independent from order-review and production state.
- Production eligibility is recalculated from the verified payment total and approved payment policy.

---

### UC-018 — View Order and Payment Information

| Attribute | Description |
|---|---|
| Primary actors | Customer, Admin |
| Goal | Review order information, payment attempts, verified payments and outstanding balances. |
| Preconditions | Customer is authenticated; Admin is authenticated and authorized for administrative views. |
| Trigger | User opens order history, order details or payment summary. |
| Related requirements | FR-ORDER-008, FR-ORDER-009, FR-PAY-008, FR-PAY-010, FR-PAY-011, FR-ADMIN-002, FR-ADMIN-010, NFR-SEC-003, NFR-SEC-004, NFR-PRF-002 |
| Related business rules | BR-014, BR-018, BR-025 |
| Main data | Order, OrderItem, Payment, User |

**Main flow**

1. User requests an order list or a specific order/payment summary.
2. Backend authenticates the caller.
3. For Customer, backend restricts results to records owned by that customer.
4. For Admin, backend checks the required permission and operational purpose.
5. Backend returns bounded/paginated order and payment information.
6. Client displays order state, payment state, amount paid and outstanding balance as separate values.

**Alternative and exception flows**

- Customer changes a record identifier to access another user's record: deny access using the configured 403/404 policy.
- Order does not exist or is inaccessible: return a safe not-found/inaccessible response.
- Payment remains pending/unverified: display that state; do not show it as received payment.

**Postconditions**

- No business state changes occur through a read-only view.

---

### UC-019 — Update Production Progress

| Attribute | Description |
|---|---|
| Primary actor | Admin |
| Goal | Record an allowed production progress transition. |
| Preconditions | Admin is authenticated and authorized; order is eligible for production; required payment condition is verified. |
| Trigger | Admin opens an approved order and submits a production status update. |
| Related requirements | FR-STATUS-001 to FR-STATUS-006, FR-ADMIN-009, FR-ADMIN-013, FR-PAY-012, NFR-REL-002 |
| Related business rules | BR-012 to BR-014, BR-021 to BR-023 |
| Main data | Order, payment summary, production status/history, audit event |

**Proposed MVP production lifecycle**

`Not Started → In Production → Production Completed`

**Main flow**

1. Admin opens an approved order.
2. Backend verifies Admin permission and current order, payment and production state.
3. Admin selects the next permitted production status and optionally enters a note.
4. Backend verifies that the transition follows the approved sequence.
5. For transition to In Production, backend verifies that the required full payment or advance has been verified.
6. Backend records the new state, actor, timestamp and permitted note/history.
7. Backend creates an in-app notification and queues other configured notifications.
8. Client displays the updated production status.

**Alternative and exception flows**

- Payment requirement not met: reject start of production.
- Invalid or backward transition: reject without changing the current state.
- Caller is a Customer or unauthorized role: deny update.
- Order is rejected/cancelled or otherwise ineligible: reject update.
- Notification delivery fails: retain the committed production update; retry notification separately.
- Production Completed: outstanding balance becomes due only if that proposed payment milestone is approved.

**Postconditions**

- Production history is recorded.
- Payment and order-review states are not overwritten by the production state.
- No delivery/shipment state is created.

---

### UC-020 — View Production Progress

| Attribute | Description |
|---|---|
| Primary actor | Customer |
| Goal | View current production state and customer-visible update history for an own order. |
| Preconditions | Customer is authenticated and owns the order. |
| Trigger | Customer opens order tracking. |
| Related requirements | FR-ORDER-009, FR-STATUS-007, FR-STATUS-008 |
| Related business rules | BR-018, BR-021, BR-022 |
| Main data | Order, production status/history |

**Main flow**

1. Customer opens an order.
2. Backend verifies order ownership.
3. Backend returns current production status and customer-visible history.
4. Client displays the progress information and timestamps.

**Alternative and exception flows**

- Order belongs to another customer: deny access.
- No production update exists: display Not Started only if that is the approved initial status for the order.
- Admin-only internal note: do not expose it in the customer history.

**Postconditions**

- No business state changes occur.
- Customer sees production progress only, not delivery or shipment tracking.

---

### UC-021 — Request Order Cancellation

| Attribute | Description |
|---|---|
| Primary actors | Customer; Admin for post-approval review |
| Goal | Request cancellation according to the order's current state and approved cancellation policy. |
| Preconditions | Customer is authenticated and owns the order; order is not in a state that makes cancellation unavailable. |
| Trigger | Customer selects Request Cancellation. |
| Related requirements | FR-ORDER-011, FR-ORDER-012, FR-PAY-016 |
| Related business rules | BR-024, BR-026 |
| Main data | Order, cancellation request/decision history, audit event, Payment/refund reconciliation record if applicable |

**Proposed policy flow**

1. Customer opens an eligible order and requests cancellation.
2. Backend verifies ownership and current order/production state.
3. If the order has not yet been approved, the system may cancel it directly under the proposed policy and record the action.
4. If the order has been approved but production has not started, the system records a cancellation request for Admin review.
5. Admin reviews the request and approves or rejects it with an outcome and reason.
6. Backend records the decision, actor and timestamp and notifies the customer.
7. Any externally processed refund is reconciled and recorded only under an approved refund procedure.

**Alternative and exception flows**

- Production has started: no customer self-service cancellation is offered under the proposed policy; the customer must contact the business for an exception handled through an approved process.
- Order already cancelled/completed: reject duplicate or invalid request.
- Duplicate request: return the current cancellation state without creating another active request.
- Refund policy/provider capability unresolved: do not promise or automatically initiate a refund.

**Postconditions**

- Cancellation request/decision is recorded.
- Payment records are not erased or altered merely because an order is cancelled.

---

### UC-022 — Manage Catalogue, Options and Pricing

| Attribute | Description |
|---|---|
| Primary actor | Admin |
| Goal | Maintain categories, offerings, customization fields, route settings and supported pricing rules. |
| Preconditions | Admin is authenticated and authorized; required business decisions and validation rules are available. |
| Trigger | Admin opens catalogue management. |
| Related requirements | FR-CAT-001 to FR-CAT-009, FR-CUS-001 to FR-CUS-007, FR-PRICE-001 to FR-PRICE-010, FR-ADMIN-003 to FR-ADMIN-006, FR-ADMIN-013 |
| Related business rules | BR-001 to BR-005, BR-017, BR-023, BR-025, BR-026 |
| Main data | Category, Product/Offering, Option, OptionValue, ProductOption, pricing configuration, audit event |

**Main flow**

1. Admin opens catalogue management.
2. Admin creates or updates a category or offering.
3. Admin sets its offering type: `PRINT_PRODUCT` or `DESIGN_SERVICE`, once approved.
4. Admin enters public details and publication state.
5. Admin defines supported configuration fields, allowed values, required state and dependencies.
6. Admin configures order route: `DIRECT_ONLY`, `QUOTE_ONLY` or `DIRECT_OR_QUOTE`, once approved.
7. Admin configures supported pricing rules.
8. Backend validates catalogue, option and pricing consistency.
9. Admin previews customer configuration and price behaviour.
10. Admin publishes the offering only when required data and rules are valid.
11. Backend records relevant audit events.

**Alternative and exception flows**

- Duplicate slug/name or invalid category relationship: reject with validation feedback.
- A price rule is incomplete or unsupported: do not publish it as automatically priceable.
- An option value is inactive or not available to the offering: prevent selection for new transactions.
- Attempt to delete a record referenced by historical transactions: use deactivation/restriction rather than destructive deletion.
- Catalogue/price change after a quotation/order has been issued: preserve historical transaction snapshots.

**Postconditions**

- Catalogue data is updated according to permissions and validation rules.
- Historical quotation/order snapshots remain unchanged.

---

### UC-023 — Manage Customer Account Information

| Attribute | Description |
|---|---|
| Primary actor | Admin |
| Goal | Find and manage customer records needed for business operations. |
| Preconditions | Admin is authenticated and has the relevant customer-management permission. |
| Trigger | Admin searches for or opens a customer record. |
| Related requirements | FR-AUTH-011, FR-ADMIN-001, FR-ADMIN-002, FR-ADMIN-013, NFR-SEC-003, NFR-PRIV-001 |
| Related business rules | BR-018, BR-023, BR-026 |
| Main data | User, audit event |

**Main flow**

1. Admin opens customer management.
2. Backend verifies Admin permission and applies bounded search.
3. Admin searches and opens a customer record.
4. Backend returns only the customer information required for the permitted business purpose.
5. If account suspension/reactivation is approved for the MVP, Admin selects the action and supplies any required reason.
6. Backend updates account state and records an audit event.

**Alternative and exception flows**

- Admin lacks permission: deny access.
- Customer record is not found or not accessible: return a safe response.
- Account suspension policy is not approved: do not expose the action as an available production operation.
- Customer has an active session when suspended: protected customer operations must be denied on subsequent backend checks.

**Postconditions**

- Any permitted account change is recorded and auditable.

---

### UC-024 — View the Operational Dashboard

| Attribute | Description |
|---|---|
| Primary actor | Admin |
| Goal | Review basic operational and financial indicators for a selected period. |
| Preconditions | Admin is authenticated and authorized; metric definitions, currency and date basis are configured. |
| Trigger | Admin opens the dashboard and selects a date range. |
| Related requirements | FR-ADMIN-011 to FR-ADMIN-013, NFR-PRF-002, NFR-OBS-001 |
| Related business rules | BR-014, BR-023, BR-025, BR-026 |
| Main data | Order, Payment, relevant status history and audit records |

**Main flow**

1. Admin opens the dashboard.
2. Backend verifies analytics permission.
3. Admin selects a date range or accepts the default range.
4. Backend calculates order count, order value, verified payments received, outstanding balances and order counts by status.
5. Backend labels the currency, date range and metric basis.
6. System displays results and provides access to source records where permitted.

**Alternative and exception flows**

- Invalid date range: return validation feedback.
- Currency policy not confirmed: do not combine amounts across currencies without an approved conversion rule.
- Payment is pending/unverified: exclude it from verified payments received.
- Reconciliation mismatch: surface the issue for investigation rather than silently adjusting source records.

**Postconditions**

- Dashboard data is read-only and traceable to underlying order/payment records.

---

### UC-025 — Receive Business Notifications

| Attribute | Description |
|---|---|
| Primary actor | Customer; Notification/Email Service |
| Supporting actors | CraftFlow backend; Admin as the initiator of some business events |
| Goal | Inform a customer about important account, quotation, order, payment or production events. |
| Preconditions | A relevant business event has committed; the notification channel is configured; the customer has an eligible destination/preference. |
| Trigger | A relevant event occurs, such as quotation issue/revision, order decision, payment result or production update. |
| Related requirements | FR-QUOTE-011, FR-NOTIF-001 to FR-NOTIF-004, NFR-REL-001, NFR-OBS-001 |
| Related business rules | BR-014, BR-023, BR-026 |
| Main data | Notification, notification preference, related business record |

**Main flow**

1. A business operation commits successfully.
2. Backend creates a notification event linked to the relevant business record.
3. Notification service selects configured channels (in-app, transactional email, and Android push in the mobile release).
4. Service attempts delivery.
5. Delivery result is recorded for monitoring/retry as appropriate.
6. Customer views the notification or receives it through the configured channel.

**Alternative and exception flows**

- No email address or channel configured: use another configured channel or retain the in-app notification where supported.
- Delivery provider unavailable: retry according to the delivery policy; do not roll back the committed quotation, order, payment or production update.
- Android notification permission is denied: do not claim push delivery; retain other supported customer access to the information.

**Postconditions**

- Notification attempts do not change the success/failure outcome of the underlying business transaction.

---

### UC-026 — Use Customer Functionality Through Android

| Attribute | Description |
|---|---|
| Primary actor | Customer |
| Supporting actors | CraftFlow backend; Google Identity Service; Card/Koko providers; Object Storage; Notification Service |
| Goal | Complete supported customer tasks through the Android application. |
| Preconditions | Android release is deployed; customer has a supported device and network connection. |
| Trigger | Customer opens the Android application. |
| Related requirements | FR-MOB-001 to FR-MOB-008, NFR-COMP-001, NFR-COMP-002 |
| Related business rules | BR-018 to BR-022, BR-025 |
| Main data | Same backend data used by web clients |

**Main flow**

1. Customer opens the Android application.
2. Customer registers or authenticates through the supported method.
3. Customer browses and configures active offerings.
4. App sends configuration to the backend for validation and price calculation.
5. Customer uploads files and submits an eligible quotation request or direct order.
6. Customer responds to quotations and confirms an order when applicable.
7. Customer pays an approved amount through an available provider.
8. Customer views quotations, order history, payment summary and production progress.
9. App displays notifications according to the configured mobile notification policy and user permission.

**Alternative and exception flows**

- Network unavailable: display a recoverable error and do not present unsynchronized actions as committed.
- Unsupported device/OS: provide a clear compatibility message according to the approved Android baseline.
- Payment redirect returns success without verified backend state: display pending/verification state rather than confirmed success.
- Mobile client sends a manipulated price, role, user ID or production state: backend ignores/rejects it and applies authoritative business rules.

**Postconditions**

- Android uses the same backend and business rules as web.
- Android does not independently determine authoritative price, authorization, payment success or production state.

---

## 5. Consolidated Business Rules

The following table consolidates the existing rules in Section 5 of `02-srs.md`. The original identifiers are retained so that requirements and traceability references remain stable.

**Status meanings:** **Required** = stated as a mandatory rule in the draft SRS; **Confirmed scope** = explicit project boundary; **Proposed** = business-owner approval is still pending; **Needs confirmation/TBD** = must be resolved before the related behaviour is finalized. A rule's presence here does not itself constitute approval.

| Rule ID | Business rule | Status | Main enforcement point |
|---|---|---|---|
| BR-001 | Only active/published categories and offerings are visible in the public customer catalogue and search results. | Required | Catalog service and public API queries |
| BR-002 | The initial catalogue supports two offering types: `PRINT_PRODUCT` and selected `DESIGN_SERVICE`. | Proposed | Catalogue validation and product/offering configuration |
| BR-003 | Each offering has one configured route: `DIRECT_ONLY`, `QUOTE_ONLY` or `DIRECT_OR_QUOTE`. | Proposed | Catalog service and transaction eligibility validation |
| BR-004 | If no supported automatic pricing rule applies, the configuration may use quotation only when the configured route allows quotation. A `DIRECT_ONLY` offering with an unpriceable configuration must be blocked from direct submission and must not silently create a quotation. | Proposed | Pricing service and order/quotation submission services |
| BR-005 | Backend validates offering configuration and calculates authoritative prices. Client-supplied totals are never authoritative. | Required | Pricing service and transaction services |
| BR-006 | A quotation request and an order are separate business records with separate references and lifecycles. | Required | Quotation and order services; database relationships |
| BR-007 | An issued quotation version is immutable. A revision creates a new version and supersedes the previous version without deleting its history. | Proposed | Quotation service and quotation version storage |
| BR-008 | Customer acceptance of a quotation is followed by a separate order review/confirmation step. Acceptance alone does not create an order. | Proposed | Quotation response and order-confirmation services |
| BR-009 | An order created from an accepted quotation preserves the accepted quotation's price, currency, configuration and terms. | Required | Order creation transaction and snapshot fields |
| BR-010 | Under the proposed sequence, Admin approves/rejects a submitted order before the customer can pay. | Proposed | Order state service and payment initiation service |
| BR-011 | Payment arrangement is full payment or advance payment. Admin sets the advance amount/percentage for an order before the customer is asked to pay, within an approved policy. | Proposed | Payment-terms service and order snapshot |
| BR-012 | Production may start only after the required full payment or approved advance has been verified by the backend. | Proposed | Production transition service and verified payment records |
| BR-013 | Under the proposed MVP policy, the remaining balance becomes due when production is marked completed. | Proposed | Payment balance calculation and production completion event |
| BR-014 | Payment state is independent from order-review state and production state. One state must not overwrite or impersonate another. | Required | Separate state fields/services and status histories |
| BR-015 | Payment success is determined by trusted provider verification, not by a browser/app redirect or customer-supplied proof alone. | Required | Payment provider adapter and webhook/verification service |
| BR-016 | Provider events and payment processing are idempotent. The same provider event/transaction must not increase the paid total more than once. | Required | Payment service, unique provider-event reference and database transaction |
| BR-017 | Historical quotation/order commercial and configuration snapshots must not silently change when catalogue, option or price data changes. | Required | Snapshot creation and update restrictions |
| BR-018 | Customers may access only their own protected records and files. Authorized Admin access is subject to permission and business-purpose checks. | Required | Backend authorization and resource ownership checks |
| BR-019 | Guests may browse and configure eligible offerings, but must authenticate before submitting a quotation request or order. | Proposed | Authentication middleware and transaction submission services |
| BR-020 | Initial MVP order contains one configured offering; multi-item cart/order is deferred. | Proposed | Order/quotation validation and data model alignment |
| BR-021 | Proposed MVP production statuses are `Not Started → In Production → Production Completed`. Only valid transitions are accepted. | Proposed | Production state service and status-history storage |
| BR-022 | CraftFlow tracks production progress only. It does not represent delivery, dispatch, courier or shipment tracking. | Confirmed scope | Scope controls, UI wording and production status model |
| BR-023 | MVP uses one all-purpose Admin role with explicit server-side permission checks and audit events for sensitive actions. | Proposed | Authentication/authorization middleware and audit service |
| BR-024 | Proposed cancellation policy: customer may cancel before Admin approval; after approval and before production, cancellation requires Admin review; after production starts, customer self-service cancellation is unavailable. | Proposed | Order cancellation service and status checks |
| BR-025 | LKR is the planning currency assumption. The business must confirm currency and selected payment providers must support the approved transaction currency. | Needs confirmation | Pricing, quotation, order, payment and reporting services |
| BR-026 | Tax, discount, surcharge, currency conversion, rounding, file retention, refund and quotation-expiry policies must be approved before the affected calculation or operation is finalized. | TBD | Business decision register; pricing, quotation, payment and file policies |

### 5.1 Rule interpretation and enforcement details

1. **No client authority:** Browser and Android clients may collect inputs and display backend results. They cannot decide the final customer identity, role, price, payment outcome or production state.
2. **State separation:** Quotation response, order review, payment and production are separate lifecycles. Transitions in one lifecycle must not accidentally overwrite another.
3. **Snapshot integrity:** A transaction stores the commercial/configuration data that was agreed at the time of confirmation. Current catalogue values are not a substitute for historical transaction values.
4. **Authorization by record:** Every request referencing a quotation, order, payment or file must verify the caller's ownership or explicit administrative permission. Merely hiding a frontend control is insufficient.
5. **External service trust:** Google identity and payment outcomes must be validated through the relevant provider's trusted server-side mechanism.
6. **Operational failure handling:** Notification or provider failure must not cause CraftFlow to claim a business operation succeeded when it did not, nor should a notification failure undo a committed business operation.

### 5.2 Decisions that must be resolved before affected features are finalized

| Decision ID | Decision required | Current position | Blocks or affects |
|---|---|---|---|
| PD-01 | Exact launch catalogue and classification of each item as `PRINT_PRODUCT` or `DESIGN_SERVICE` | Proposed; examples/catalogue list required | Catalogue and configuration |
| PD-02 | Order route for each offering | Proposed; choose Direct only, Quote only or Both per offering | Catalogue, pricing, order/quotation eligibility |
| PD-03 | Separate quotation acceptance and order confirmation | Proposed | Quotation-to-order workflow and API |
| PD-04 | Admin approval before payment | Proposed | Order and payment lifecycle |
| PD-05 | Advance amount/percentage and allowed bounds | Proposed; bounds TBD | Payment terms and balance calculation |
| PD-06 | Remaining balance due event | Production Completed proposed | Payment balance and production workflow |
| PD-07 | Currency, tax, discounts, fees and rounding | LKR assumed; policy not confirmed | Pricing, quotation, payment and dashboard |
| PD-08 | Single offering per order versus multiple items | Charter proposes one; current DB/API drafts support multiple | Quotation/order cardinality, schema and API |
| PD-09 | File formats, size/count limits and retention | PDF/JPG/JPEG/PNG proposed; limits/retention TBD | Upload and storage |
| PD-10 | Production status lifecycle and transition permissions | Three-state lifecycle proposed | Production update and tracking |
| PD-11 | One Admin role versus separate operational roles | One Admin role proposed | Authorization |
| PD-12 | Admin MFA method and onboarding | Mandatory MFA proposed; method TBD | Authentication and Admin access |
| PD-13 | Cancellation and refund policy | Cancellation proposed; automated refunds out of scope | Order cancellation and payment reconciliation |
| PD-14 | Notification channels/providers | In-app/email proposed; Android push in mobile phase | Notifications |
| PD-15 | Dashboard metric definitions and date basis | Basic metrics proposed | Analytics and reporting |
| PD-16 | Web-first and Android-subsequent release sequence | Proposed | Release planning and acceptance |
| PD-17 | Guest browse/configure policy | Proposed | Public catalogue and transaction submission |
| PD-18 | Currency confirmation | LKR planning assumption | All monetary operations |
| PD-19 | Email verification/password reset policy | Password reset recommended; verification TBD | Authentication |
| PD-20 | Android minimum OS and browser/device support baseline | TBD | Release acceptance |
| PD-21 | Card/Koko provider details, merchant eligibility, callbacks and settlement | TBD | Payment integration |
| PD-22 | File storage/scanning provider | Private object storage proposed; provider TBD | File upload and security |
| PD-23 | Performance targets, expected load, retention and backup RPO/RTO | TBD | Production readiness and NFR verification |

---

## 6. Cross-Use-Case State and Data Rules

### 6.1 Separate business lifecycles

The system must not model quotation, order, payment and production as one combined status field.

| Lifecycle | Example states/values | Governing use cases |
|---|---|---|
| Quotation request/version | Submitted, In Review, Issued, Revision Requested, Accepted, Declined, Expired, Superseded (exact state names to be finalized) | UC-008 to UC-012 |
| Order review | Submitted/Pending Review, Approved, Rejected, Cancelled (exact enum and transitions to be finalized) | UC-012 to UC-015, UC-021 |
| Payment | Pending, Successful/Verified, Failed, Cancelled, Unverifiable; aggregate order payment may be Unpaid, Partially Paid or Paid | UC-015 to UC-018 |
| Production | Not Started, In Production, Production Completed (proposed) | UC-019 to UC-020 |
| Notification delivery | Queued, Sent/Delivered, Failed/Retrying (implementation states to be defined) | UC-025 |

An order may be approved while unpaid and not yet in production. A failed payment must not automatically reject the order. A production update must not mark a payment successful. Production completion may make a remaining balance due only after approval of the relevant policy.

### 6.2 Core data invariants

- A customer quotation and its order have distinct references and records.
- An accepted quotation can produce at most one order under the proposed model.
- An order created from a quotation copies the accepted commercial/configuration snapshot.
- A direct order is permitted only when the offering route and configuration permit it.
- A customer can retrieve only their own protected transaction data and files.
- A payment is associated with an order and is counted in the balance only after trusted verification.
- Repeated callbacks for one provider transaction do not double-count payment.
- File metadata must point to the intended customer and quotation/order context; private file access is authorized independently of whether a user knows the file ID.
- Catalogue deactivation or price changes do not rewrite historic transactions.
- Routine deletion must not cascade-delete historical quotation, order or payment records.

---

## 7. Use Case to Requirement Traceability

The following is a high-level mapping. The complete requirement-level traceability remains in `09-requirement-traceability-matrix.md`.

| Use case | Primary SRS requirement references |
|---|---|
| UC-001 | FR-CAT-001 to FR-CAT-007, FR-CAT-010 |
| UC-002 | FR-CAT-008 to FR-CAT-010, FR-CUS-001 to FR-CUS-007 |
| UC-003 | FR-PRICE-001 to FR-PRICE-010 |
| UC-004 | FR-AUTH-001, FR-AUTH-002, FR-AUTH-009 |
| UC-005 | FR-AUTH-003 to FR-AUTH-005, FR-AUTH-009, FR-AUTH-010 |
| UC-006 | FR-AUTH-005, FR-AUTH-006 |
| UC-007 | FR-FILE-001 to FR-FILE-008 |
| UC-008 | FR-QUOTE-001 to FR-QUOTE-003, FR-QUOTE-008; FR-CUS-003, FR-FILE-001 |
| UC-009 | FR-QUOTE-003, FR-QUOTE-008, FR-ADMIN-001, FR-ADMIN-007, FR-ADMIN-013 |
| UC-010 | FR-QUOTE-004, FR-QUOTE-005, FR-QUOTE-008, FR-QUOTE-011, FR-ADMIN-007, FR-ADMIN-013 |
| UC-011 | FR-QUOTE-005 to FR-QUOTE-008 |
| UC-012 | FR-QUOTE-009, FR-QUOTE-010, FR-ORDER-002, FR-ORDER-003, FR-ORDER-005 |
| UC-013 | FR-ORDER-001, FR-ORDER-003 to FR-ORDER-008; FR-PRICE-001, FR-PRICE-005 to FR-PRICE-007 |
| UC-014 | FR-ORDER-006, FR-ORDER-007, FR-ADMIN-008, FR-ADMIN-013 |
| UC-015 | FR-PAY-001, FR-PAY-003 to FR-PAY-005 |
| UC-016 | FR-PAY-001 to FR-PAY-005, FR-PAY-008, FR-PAY-010, FR-PAY-014, FR-PAY-015 |
| UC-017 | FR-PAY-006 to FR-PAY-010, FR-PAY-014 to FR-PAY-016; FR-ADMIN-010, FR-ADMIN-013 |
| UC-018 | FR-ORDER-008, FR-ORDER-009, FR-PAY-008, FR-PAY-010, FR-ADMIN-002, FR-ADMIN-010 |
| UC-019 | FR-STATUS-001 to FR-STATUS-006, FR-ADMIN-009, FR-ADMIN-013, FR-PAY-012 |
| UC-020 | FR-ORDER-009, FR-STATUS-007, FR-STATUS-008 |
| UC-021 | FR-ORDER-011, FR-ORDER-012, FR-PAY-016 |
| UC-022 | FR-CAT-001 to FR-CAT-009, FR-CUS-001 to FR-CUS-007, FR-PRICE-001 to FR-PRICE-010, FR-ADMIN-003 to FR-ADMIN-006, FR-ADMIN-013 |
| UC-023 | FR-AUTH-011, FR-ADMIN-001, FR-ADMIN-002, FR-ADMIN-013 |
| UC-024 | FR-ADMIN-011 to FR-ADMIN-013 |
| UC-025 | FR-QUOTE-011, FR-NOTIF-001 to FR-NOTIF-004 |
| UC-026 | FR-MOB-001 to FR-MOB-008 |

### 7.1 Cross-cutting non-functional requirements

These NFRs apply across multiple use cases and must not be tested only through one screen or endpoint.

| NFR group | Requirement IDs | Applicable use cases / areas |
|---|---|---|
| Security and privacy | NFR-SEC-001 to NFR-SEC-011, NFR-PRIV-001 | UC-004 to UC-023; all protected APIs, file and payment operations |
| Reliability and consistency | NFR-REL-001 to NFR-REL-003 | UC-008 to UC-025, especially transaction, payment, notification and status operations |
| Performance and pagination | NFR-PRF-001, NFR-PRF-002 | UC-001, UC-009, UC-018, UC-023, UC-024 |
| Usability and responsive UI | NFR-USE-001, NFR-USE-002 | Web customer and Admin use cases; error/loading/feedback states |
| Maintainability and API contract | NFR-MNT-001, NFR-MNT-002 | All API-backed use cases and backend modules |
| Client consistency and Android support | NFR-COMP-001, NFR-COMP-002 | UC-026 and shared web/mobile workflows |
| Observability | NFR-OBS-001 | Authentication, authorization, file, payment, Admin and business state changes |

---

## 8. Design and Documentation Gaps to Resolve

The following are not new approved requirements. They are inconsistencies or omissions found when comparing the current Charter, SRS, User Roles, Workflows, Architecture, Database Design and API Design. Resolve them before treating the affected use cases as implementation-ready.

| Gap ID | Finding | Affected use cases | Required resolution |
|---|---|---|---|
| GAP-UC-001 | **Offering versus Product terminology:** Charter/SRS define an Offering as a printing product or design service, while the current database/API mainly model `Product`. | UC-001 to UC-003, UC-008, UC-013, UC-022, UC-026 | Decide whether `Product` is the database implementation of the broader Offering concept or whether the schema needs a distinct offering model/type. Keep customer wording and domain terminology consistent. |
| GAP-UC-002 | **One offering versus multiple items:** Charter PD-08 proposes one configured offering per MVP order; database and API drafts support multiple quotation/order items, and the API quotation example submits two items. | UC-008, UC-012, UC-013 | Confirm the MVP cardinality. Update Charter/SRS, workflows, database cardinalities and API validation consistently. |
| GAP-UC-003 | **Separate quote acceptance and order confirmation:** SRS/workflows require a separate customer confirmation after acceptance, but `POST /api/v1/quotations/:id/accept` in API design may be interpreted as creating an order immediately. | UC-011, UC-012 | Separate quotation response from order confirmation in the API contract. Define a distinct order-confirmation operation and idempotency behaviour. |
| GAP-UC-004 | **Direct order endpoints are missing:** Charter/SRS/workflows allow direct orders, but API design does not define a customer direct-order creation endpoint. | UC-002, UC-003, UC-013 | Add a customer-authorized direct-order endpoint, request/response schema, idempotency, price revalidation and error cases. |
| GAP-UC-005 | **Order approval/rejection endpoints are missing:** API design includes an Admin production status endpoint but no distinct Admin approval/rejection operation. | UC-014, UC-015 | Define separate order review/approve/reject endpoints and ensure production status cannot be changed through the same ambiguous action. |
| GAP-UC-006 | **Request revision action is missing:** SRS and workflow allow a customer to request quotation revision, but API design only lists accept and reject. | UC-011 | Add a customer request-revision operation and define its allowed quotation states and history. |
| GAP-UC-007 | **Quotation version persistence is not represented clearly in the ERD:** the SRS requires immutable quotation versions, but the current database design describes one `Quotation` record with overall amounts/status and no explicit version entity. | UC-010 to UC-012 | Design quotation version, response and history persistence before implementing immutable version behaviour. |
| GAP-UC-008 | **Pricing endpoint and pricing-rule schema are incomplete:** SRS/workflows require backend price calculation, but API design does not define a price-calculation endpoint and database design lists pricing models only partially. | UC-002, UC-003, UC-013, UC-022 | Specify price request/response, pricing rule persistence, validation and option-value price relationships. |
| GAP-UC-009 | **Order and production state history are not represented:** SRS requires timestamped order and production history, but database design has no dedicated status-history entities. | UC-014, UC-019, UC-020, UC-021 | Add order-status and production-status history persistence, including actor, timestamp, reason/note and visibility. |
| GAP-UC-010 | **Payment data model is too limited for the described payment lifecycle:** SRS requires payment attempts, provider events, idempotency and verified totals; current `Payment` fields do not fully describe these. | UC-015 to UC-018, UC-019 | Add payment-attempt/provider-event/idempotency design or document an equivalent robust model; define unique provider references and reconciliation rules. |
| GAP-UC-011 | **Payment terms are not modeled explicitly:** full/advance arrangement and amount due now/balance snapshot are required by the proposed workflow, but no dedicated payment-terms fields/entity are described. | UC-015, UC-016, UC-017 | Define the data fields and immutability/audit rules for payment arrangement and advance amount. |
| GAP-UC-012 | **Quotation and order snapshots are incomplete:** `order_items` includes product-name/specification/price snapshots, but quotation item name snapshot and full terms/version snapshot need confirmation. | UC-008, UC-010, UC-012, UC-013 | Define exactly which catalogue, option, file, price, currency and terms values are frozen at request, quote issue, acceptance and order confirmation. |
| GAP-UC-013 | **Artwork association and file lifecycle need clarification:** current schema links a file to either a quotation item or order item, while workflows may need the same file to move through quote-to-order stages. | UC-007, UC-008, UC-012, UC-013 | Decide whether files are copied, linked through a separate association table, or reattached with history; define deletion/retention and access logging. |
| GAP-UC-014 | **Order/quotation cardinality and unique constraint require alignment:** nullable unique `orders.quotation_id` allows at most one order per quotation, but the business process and order item cardinality must be finalized. | UC-008, UC-012, UC-013 | Confirm at-most-one-order behaviour, quote expiry/version eligibility and database constraints. |
| GAP-UC-015 | **Cancellation persistence/API is missing:** cancellation is in SRS/workflows but not represented in the API endpoint list or database design. | UC-021 | Define cancellation request/decision records, permitted transitions, API operations and refund reconciliation reference. |
| GAP-UC-016 | **Notification model/API delivery process is not detailed:** SRS requires in-app/email notifications, but schema and integration details are not defined. | UC-010, UC-014, UC-017, UC-019, UC-025 | Define notification records, event triggers, retries, provider selection and delivery status. |
| GAP-UC-017 | **Admin account suspension and customer lifecycle are only partly specified:** SRS marks account suspension proposed, while account deletion/retention and Admin onboarding remain open. | UC-004 to UC-006, UC-023 | Confirm suspension, verification, deletion/anonymization, Admin provisioning and MFA policies. |
| GAP-UC-018 | **API file deletion may conflict with historical retention:** API lists `DELETE /api/v1/artwork/:id`, while database/Charter require preserving historical transaction evidence and linked files. | UC-007 | Define when deletion is allowed, whether deletion means detach/deactivate or physical object removal, and how referenced files are retained. |
| GAP-UC-019 | **Payment balance and refund accounting are not fully specified:** database design mentions cumulative successful payments but refund/adjustment records and provider settlement semantics are unresolved. | UC-016 to UC-018, UC-021, UC-024 | Define captured/settled meaning, refunds, adjustments, overpayment handling and reconciliation before financial reporting is accepted. |
| GAP-UC-020 | **Clarification communication is unspecified:** Admin may request clarification during quotation review, but the channel and persistence are not defined. | UC-009, UC-010, UC-025 | Decide whether clarification is handled by in-app messages, email or an external manual process; define what must be recorded. |

---

## 9. Verification Guidance

Each implemented use case should have one or more test cases. Tests must cover normal behaviour, authorization, invalid state, duplicate requests, external-service failure and data integrity as relevant.

### 9.1 Minimum use case verification examples

| Use case | Minimum verification examples |
|---|---|
| UC-001 | Public catalogue returns only active/published records; pagination is bounded; inactive records are excluded from search. |
| UC-002 | Test all three route values with priceable and unpriceable configurations; reject inactive options and invalid quantities. |
| UC-003 | Verify fixed, quantity-tier and add-on calculations after approval; unsupported rule returns `QUOTE_REQUIRED`; client-supplied totals are ignored/rejected. |
| UC-004 | Valid registration creates a Customer; duplicate/malformed fields fail; public registration cannot create an Admin. |
| UC-005 | Valid password and Google flows succeed; invalid/expired credentials and suspended accounts fail; account linking follows the approved policy. |
| UC-006 | Profile fields are restricted; logout revokes the applicable credential/session. |
| UC-007 | Allowed and disallowed files are tested; content is checked; private files cannot be accessed by another customer; object-storage failures do not create successful attachment records. |
| UC-008 | Authenticated eligible customer can submit; guest, quote-disallowed route, stale product and invalid file association are rejected; retries do not create duplicate requests. |
| UC-009 | Only authorized Admin can review; customers cannot access the Admin queue; paginated results are bounded. |
| UC-010 | Issued quote version is immutable; revision creates a new version; prior version is superseded; concurrent issuance cannot create two current versions. |
| UC-011 | Owner can accept/decline/request revision only on current unexpired version; another customer and stale versions are rejected. |
| UC-012 | Accepted quote requires separate confirmation; confirmation creates at most one order; order snapshot matches accepted quote exactly. |
| UC-013 | Direct order requires authentication, allowed route and automatic pricing; changed price requires renewed customer confirmation; duplicate submit is safe. |
| UC-014 | Only Admin may approve/reject; rejection requires reason; stale/concurrent decisions are rejected and audited. |
| UC-015 | Full/advance values are validated; terms are snapshotted; unsupported or unapproved financial policy blocks finalization. |
| UC-016 | Only an approved order with an amount due can initiate payment; provider failure and redirect-only success do not mark payment successful. |
| UC-017 | Invalid webhook is rejected; valid callback is counted once; duplicate callback is idempotent; amount/currency mismatch is flagged. |
| UC-018 | Customer sees only own orders/payments; verified received total and outstanding balance reconcile with payment records. |
| UC-019 | Invalid production transition is rejected; production cannot start before verified required payment; history records actor/time. |
| UC-020 | Customer sees own production history; another customer's order is inaccessible; delivery states are absent. |
| UC-021 | Pre-approval and post-approval cancellation paths follow the approved policy; production-started self-cancellation is blocked under the proposal. |
| UC-022 | Admin can manage catalogue/options/prices; invalid pricing rule cannot be published as priceable; historic snapshots do not change. |
| UC-023 | Only authorized Admin can search/manage customers; suspended account access is enforced; changes are audited. |
| UC-024 | Dashboard totals reconcile against source orders and verified payments for a fixed date range and currency. |
| UC-025 | Delivery failure does not roll back the business event; notification retries do not duplicate or mutate business transactions. |
| UC-026 | Android uses backend-calculated price and server authorization; web and Android produce consistent business outcomes. |

### 9.2 Suggested test case ID convention

Use the following convention when creating the detailed test plan:

- `TC-UC-001-01` — first test for UC-001.
- `TC-UC-001-02` — second test for UC-001.
- Continue the same pattern for each use case.
- Link each test case to one or more SRS requirement IDs in the test case document and RTM.

Test case IDs in this document are examples of a naming convention, not evidence that tests have already been written or executed.

---

## 10. Assumptions and Constraints

1. The current proposed roles are Guest, Customer and one all-purpose Admin role.
2. Admin MFA is proposed as mandatory; the method and onboarding process remain to be selected.
3. The customer web application and Admin dashboard are delivered first; Android follows as a subsequent customer release, subject to owner approval.
4. Web and Android share one versioned REST API and one authoritative backend rule set.
5. Backend technology is Node.js, Express and TypeScript; PostgreSQL is accessed through Prisma.
6. Actual uploaded files are stored in private object storage; PostgreSQL stores metadata and references.
7. Card and Koko are the planned payment methods, subject to merchant eligibility and provider integration verification.
8. LKR is a planning assumption, not a confirmed financial policy.
9. No delivery/shipment tracking is included in this scope.
10. Proposed business decisions must be approved before the affected use case is declared ready for implementation or release acceptance.

---

## 11. Approval and Change Control

Changes to actors, use cases or business rules should be reviewed against the Project Charter, SRS, workflows, architecture, database design, API design and RTM.

A change to a business rule must record:

- Rule ID and proposed change.
- Reason for the change.
- Affected use cases and requirement IDs.
- Affected roles, workflows, API endpoints, database entities and test cases.
- Business owner approval and approval date.
- Required updates to related project documents.

| Role | Name | Approval date | Status |
|---|---|---|---|
| Business owner | TBD | TBD | Pending |
| Project owner | TBD | TBD | Pending |

---

## 12. Document Status

This document is a draft baseline derived from CraftFlow documents available on 2026-12-02. The use cases describe intended behaviour and the business rules retain the status assigned in the SRS. It does not confirm that APIs, database structures, integrations, test cases or application features have been implemented.

**Revision 0.1:** Initial use case model and detailed use case descriptions created; existing SRS business rules BR-001 to BR-026 consolidated; cross-document gaps and verification guidance recorded.
