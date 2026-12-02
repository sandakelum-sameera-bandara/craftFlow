# CraftFlow — User Workflows

| Field | Details |
|---|---|
| Project | CraftFlow |
| Document ID | CF-DOC-004 |
| Version | 0.3 |
| Status | Draft — recommended MVP workflows pending business approval |
| Last updated | 2026-11-22 |
| Related documents | [01-project-charter.md](01-project-charter.md), [02-srs.md](02-srs.md), [03-user-roles.md](03-user-roles.md), [05-system-architecture.md](05-system-architecture.md) |

> These workflows describe proposed MVP behaviour. Any step marked **Proposed** depends on approval of the business decision register. Payment, order, quotation, and production states must remain separate concepts.

## 1. Actors

- **Guest:** browses/configures but cannot submit a business transaction.
- **Customer:** submits quotations/orders, pays, and tracks their own records.
- **Admin:** manages catalogue, quotations, orders, payments, and production progress.
- **External provider:** Google identity, Card gateway, Koko, file storage, and notification services.

## 2. Workflow Principles

1. The backend is authoritative for permissions, configuration validation, price calculation, quotation terms, order state, payment state, and production state.
2. Customers must authenticate before submitting a quotation request or order.
3. Each offering is configured as DIRECT_ONLY, QUOTE_ONLY, or DIRECT_OR_QUOTE.
4. If a configuration cannot be priced by an enabled pricing rule, it must use the quotation route.
5. An issued quotation is versioned. A revision does not overwrite the previously issued version.
6. An accepted quotation requires a separate customer order confirmation under the proposed flow.
7. Admin approval happens before payment under the proposed sequence.
8. Production begins only after the required payment has been verified.
9. Payment status is not the same as order status or production status.
10. CraftFlow tracks production only; no delivery/shipment workflow is included.

## 3. WF-AUTH-001 — Customer Registration

**Primary actor:** Guest  
**Goal:** Create a customer account.

**Preconditions:** User is not authenticated.

**Main flow:**
1. Guest opens registration.
2. Guest enters the fields defined by the approved registration policy.
3. Client performs basic input checks.
4. Backend validates the fields and checks for an existing account.
5. Backend creates a Customer account and hashes the password if password authentication is used.
6. If email verification is required, the system sends a verification message and limits account actions until verified.
7. System confirms account creation and establishes an authenticated session according to the authentication design.

**Alternative/error flows:**
- Existing email: show a safe duplicate-account message without exposing another account's private details.
- Invalid field: return field-level validation errors.
- Email verification delivery fails: do not falsely show the account as verified; provide safe retry.
- Database/service failure: show retryable error and do not claim successful registration.

**Postcondition:** A Customer account exists. Verification state follows the approved policy.

**Related requirements:** FR-AUTH-001 to FR-AUTH-003, FR-AUTH-009.

## 4. WF-AUTH-002 — Customer Login and Google Authentication

**Primary actor:** Customer/Guest  
**Goal:** Authenticate to CraftFlow.

**Password flow:**
1. User enters email and password.
2. Backend verifies the credential against the stored password hash.
3. Backend checks account state (active/suspended).
4. Backend establishes an access session and refresh mechanism according to the architecture.
5. Client stores credentials only in the approved secure storage mechanism.

**Google flow:**
1. User selects Google sign-in.
2. Client obtains an identity token using the approved Google flow.
3. Client sends the token to the backend.
4. Backend verifies signature, issuer, audience, expiry, and required claims using Google's supported verification mechanism.
5. Backend resolves or creates the Customer account using the approved verified-email/account-linking policy.
6. Backend establishes the CraftFlow session.

**Alternative/error flows:** invalid credentials, expired/invalid Google token, suspended account, network failure, MFA challenge for Admin, or rate limit. Error messages must not reveal whether a password is correct or disclose unnecessary account information.

**Related requirements:** FR-AUTH-003 to FR-AUTH-005, FR-AUTH-010.

## 5. WF-CAT-001 — Browse and Configure an Offering

**Primary actor:** Guest or Customer  
**Goal:** Find an offering and configure its requirements.

**Main flow:**
1. User opens the catalogue.
2. Backend returns active categories and published offerings.
3. User searches/filters and opens an offering.
4. Client displays offering type, public description, order route, and active customization options.
5. User enters/selects configuration values and quantity where applicable.
6. Client sends the configuration to the backend for validation and price calculation.
7. Backend verifies that the offering and options are active and valid.
8. If a supported pricing rule applies, backend returns a price breakdown and currency.
9. If no supported pricing rule applies, backend returns that a quotation is required.
10. Client presents the available action according to the order route.

**Route behaviour:**
- DIRECT_ONLY: show direct order only when the configuration is automatically priceable. If it is not priceable, block submission and explain that the customer must contact the business; do not silently create a quotation.
- QUOTE_ONLY: show quotation request only, even if an indicative price can be calculated.
- DIRECT_OR_QUOTE: when automatic pricing is available, allow the customer to choose direct order or quotation. When automatic pricing is unavailable, require the quotation route.

**Alternative/error flows:** inactive offering, stale option values, invalid quantity, unavailable pricing rule, network failure, or unsupported configuration.

**Related requirements:** FR-CAT-001 to FR-CAT-010, FR-CUS-001 to FR-CUS-007, FR-PRICE-001 to FR-PRICE-005.

## 6. WF-FILE-001 — Upload Artwork or Reference Files

**Primary actor:** Customer  
**Goal:** Attach artwork/reference files to a quotation request or order.

**Main flow:**
1. Customer selects files from the browser/device file picker.
2. Client displays the selected filename and basic metadata.
3. Client initiates an upload with the backend.
4. Backend checks authentication, ownership context, extension/MIME/size/count policy, and upload authorization.
5. File is uploaded to private object storage using the approved controlled upload flow.
6. Backend records metadata and associates the file with the customer's draft transaction.
7. Validation/scanning is completed according to the file security policy.
8. Client displays upload success only after the backend confirms the file is safely attached and available under the applicable policy.

**Alternative/error flows:** unsupported type, oversized file, quota exceeded, corrupted content, malware/quarantine result, interrupted upload, expired upload authorization, or storage failure.

**Security:** Files must not be public by default. Download access requires record ownership or authorized Admin access and a short-lived access mechanism.

**Related requirements:** FR-FILE-001 to FR-FILE-008.

## 7. WF-PRICE-001 — Calculate a Price

**Primary actor:** Guest or Customer  
**Goal:** Obtain an authoritative price for a valid configuration.

**Main flow:**
1. Client sends offering identifier, selected options, and quantity to the price-calculation API.
2. Backend loads current active offering/options/pricing rules.
3. Backend validates configuration values and quantity limits.
4. Backend calculates the price using a supported rule: fixed price, quantity tier, and fixed option add-ons.
5. Backend returns line breakdown, total, currency, pricing timestamp/version, and any applicable validity information.
6. Client displays the returned price; it does not calculate or submit the final total as authoritative.

**Alternative flow:** If no supported pricing rule is available, the backend returns a structured QUOTE_REQUIRED result and the client offers the quotation workflow.

**Related requirements:** FR-PRICE-001 to FR-PRICE-010.

## 8. WF-QUOTE-001 — Submit a Quotation Request

**Primary actor:** Customer  
**Goal:** Request a formal price offer.

**Preconditions:** Customer is authenticated; offering permits quotation; configuration is valid.

**Main flow:**
1. Customer selects Request Quotation.
2. Customer reviews offering, configuration, quantity, contact information, and attached files.
3. Customer submits the request.
4. Backend revalidates offering, options, required fields, and file associations.
5. Backend creates a quotation request with a unique reference and immutable submission snapshot.
6. Backend assigns the initial request state (for example, Submitted) and records timestamp.
7. Customer sees the request reference and current processing state.
8. Admin receives the request in the administration queue.

**Alternative/error flows:** not authenticated, route does not permit quotation, stale/inactive offering, invalid configuration, missing required file, duplicate submission, or service failure.

**Related requirements:** FR-QUOTE-001 to FR-QUOTE-003, FR-CUS, FR-FILE.

## 9. WF-QUOTE-002 — Admin Reviews and Issues a Quotation

**Primary actor:** Admin  
**Goal:** Review customer requirements and issue a formal quotation.

**Main flow:**
1. Admin opens quotation queue.
2. Backend verifies Admin access and returns authorized requests.
3. Admin reviews specification and files.
4. Admin requests clarification from customer if information is incomplete (communication mechanism to be confirmed).
5. Admin enters the quoted amount, currency, scope/assumptions, terms, and expiry date.
6. Backend validates required commercial fields and stores a new immutable quotation version.
7. Admin issues the quotation.
8. System records issuer, issue time, version, terms, and expiry.
9. Customer is notified through configured channels.

**Revision flow:** A requested/required revision creates a new version. The old version remains in history and cannot be accepted once superseded.

**Alternative/error flows:** invalid/missing price or terms, quote expiry missing, Admin permission failure, or concurrent update. The system must prevent two conflicting active versions from being treated as current.

**Related requirements:** FR-QUOTE-004, FR-QUOTE-005, FR-QUOTE-008, FR-QUOTE-011.

## 10. WF-QUOTE-003 — Customer Responds to a Quotation

**Primary actor:** Customer  
**Goal:** Accept, decline, or request revision of an issued quotation.

**Preconditions:** Customer owns the quotation request; a current issued version exists and is not expired.

**Main flow:**
1. Customer opens the quotation.
2. System displays the current version, price, currency, specification, terms, and expiry.
3. Customer chooses Accept, Decline, or Request Revision.
4. Backend verifies ownership, current version, expiry, and response eligibility.
5. Backend records the response and timestamp.
6. If Declined, the request moves to its declined outcome.
7. If Revision Requested, the request returns to Admin review; the current issued version remains in history.
8. If Accepted, the customer is shown an order review/confirmation screen.
9. Customer confirms order creation separately.
10. Backend creates the order from the accepted quotation snapshot and links the order to the quotation/version.

**Alternative/error flows:** expired quotation, superseded version, already responded, customer does not confirm order, or request no longer eligible. A double click/retry must not create duplicate orders.

**Related requirements:** FR-QUOTE-005 to FR-QUOTE-010, FR-ORDER-002.

## 11. WF-ORDER-001 — Submit and Review a Direct Order

**Primary actor:** Customer, then Admin  
**Goal:** Submit a direct order and receive an approval decision.

**Preconditions:** Customer authenticated; offering route permits direct order; configuration passes backend validation and is automatically priceable.

**Customer flow:**
1. Customer reviews the validated configuration and server-calculated price.
2. Customer confirms order details and submits.
3. Backend revalidates current offering/option availability and price.
4. Backend creates an order with a unique reference and immutable configuration/price snapshot.
5. Order enters the review state (for example, Submitted/Pending Review).
6. Customer sees confirmation that the order was submitted for review, not that it was approved or production has started.

**Admin flow:**
7. Admin opens the order queue and reviews specifications/files.
8. Admin approves or rejects the order.
9. Backend records decision, actor, timestamp, and rejection reason if rejected.
10. Customer is notified of the decision.

**Alternative/error flows:** duplicate submission, item becomes inactive, price changes between preview and submit, invalid configuration, Admin rejection, or service error. The backend must return the final server-calculated terms; the customer must confirm again if the total changes materially before submission.

**Related requirements:** FR-ORDER-001, FR-ORDER-003 to FR-ORDER-008.

## 12. WF-ORDER-002 — Approve or Reject an Order

**Primary actor:** Admin  
**Goal:** Decide whether the submitted order can be accepted for fulfilment.

**Main flow:**
1. Admin opens an order in review state.
2. Admin checks customer details, product/service specification, files, price, and any operational constraints.
3. Admin selects Approve or Reject.
4. If Reject, Admin enters a reason; backend records the reason and rejects further payment/production actions.
5. If Approve, backend records approval and freezes the accepted commercial snapshot.
6. For approved orders, Admin sets the full/advance payment arrangement and required advance amount/percentage under the approved business policy.
7. Customer receives the approval and payment instruction.

**Alternative/error flows:** order is no longer reviewable, another Admin has already decided, required payment terms are missing, or Admin permission is insufficient.

**Related requirements:** FR-ORDER-006, FR-ORDER-007, FR-PAY-001, FR-PAY-004.

## 13. WF-PAY-001 — Pay in Full or Pay an Advance

**Primary actor:** Customer; external provider; backend  
**Goal:** Make a due payment using Card or Koko.

**Preconditions:** Order is approved; payment terms are recorded; a positive amount is due; chosen provider is available.

**Main flow:**
1. Customer opens the approved order's payment summary.
2. System displays total amount, payment arrangement, amount due now, amount paid, and outstanding balance.
3. Customer selects Card or Koko.
4. Backend creates a payment attempt with a unique internal reference and idempotency controls.
5. Customer completes the provider's checkout/authorization flow.
6. Provider returns the customer to CraftFlow and separately sends a signed server notification/webhook or supports server-side verification.
7. Backend verifies the provider result and checks transaction reference, amount, currency, and order association.
8. Backend processes the verified event idempotently and records the payment outcome.
9. Backend recalculates the order's verified paid total and outstanding balance using a database transaction.
10. Customer sees the result based on backend state, not solely on the redirect page.

**Advance-payment path (proposed):** The order's required advance is paid after Admin approval. Once the advance is verified, the order becomes eligible for production start. The balance remains outstanding and becomes due when production is marked completed.

**Full-payment path:** The customer pays the full amount due after Admin approval. Production becomes eligible after verification.

**Alternative/error flows:** pending, failed, cancelled, expired checkout, duplicate provider event, mismatched amount/currency/reference, provider timeout, or database failure. Duplicate callbacks must not double-count a payment. Unverified payments remain pending/under investigation and must not unlock production.

**Related requirements:** FR-PAY-001 to FR-PAY-016.

## 14. WF-PROD-001 — Update and Track Production Progress

**Primary actor:** Admin; Customer views  
**Goal:** Record and display production-only progress.

**Proposed MVP production states:**

1. **Not Started** — approved order; production work has not begun.
2. **In Production** — production work is underway. A transition to this state is allowed only when the required payment has been verified.
3. **Production Completed** — production work has finished. The outstanding balance becomes due under the proposed policy.

**Admin flow:**
1. Admin opens an approved order.
2. Backend verifies Admin permission, current order/payment conditions, and allowed transition.
3. Admin changes the production status and may enter an internal/customer-visible note if this distinction is approved.
4. Backend stores status, actor, timestamp, and history.
5. System creates an in-app notification and other configured notifications.

**Customer flow:**
6. Customer opens their order.
7. System displays current production status and permitted customer-visible history.

**Alternative/error flows:** invalid state transition, production start attempted before required payment, non-Admin update, order rejected/cancelled, or notification failure. A notification failure must not undo a persisted status update.

**Scope boundary:** No delivery, dispatch, courier, pickup, or shipment status is represented here.

**Related requirements:** FR-STATUS-001 to FR-STATUS-008.

## 15. WF-ORDER-003 — Request Order Cancellation

**Primary actor:** Customer, then Admin where required  
**Goal:** Request cancellation under the proposed policy.

**Proposed policy:**
- Before Admin approval: customer can submit a cancellation request that cancels the pending order.
- After Admin approval but before production: customer submits a cancellation request; Admin reviews and records approve/reject decision.
- After production begins: customer cannot self-cancel; customer must contact the business and Admin handles the case outside or through a separately approved exception process.
- Refund execution is not automated in the MVP. Any refund processed through a provider's merchant dashboard must be reconciled and recorded in CraftFlow if the business approves this operation.

**Alternative/error flows:** already cancelled, production completed, duplicate cancellation request, or cancellation prohibited by current state.

**Related requirements:** FR-ORDER-011, FR-ORDER-012, FR-PAY-016.

## 16. WF-ADMIN-001 — Manage Catalogue and Pricing

**Primary actor:** Admin

1. Admin opens catalogue management.
2. Admin creates/updates a category or offering.
3. Admin selects offering type: PRINT_PRODUCT or DESIGN_SERVICE.
4. Admin enters public details and publication state.
5. Admin defines supported customization option fields and allowed values.
6. Admin sets route: DIRECT_ONLY, QUOTE_ONLY, or DIRECT_OR_QUOTE.
7. Admin configures fixed, quantity-tier, and/or fixed option-add-on pricing rules where supported.
8. Backend validates the configuration and rule consistency.
9. Admin previews customer configuration and price results.
10. Admin publishes the offering.

**Safeguard:** Catalogue/price changes must not rewrite existing quotation or order snapshots. An invalid/incomplete price rule must not be published as automatically priceable.

**Related requirements:** FR-ADMIN-003 to FR-ADMIN-006, FR-CAT, FR-CUS, FR-PRICE.

## 17. WF-ADMIN-002 — View Dashboard and Payment Records

**Primary actor:** Admin

1. Admin opens the dashboard or payment records.
2. Backend verifies Admin access.
3. Admin selects a date range, if supported.
4. System displays order counts, order value, verified payments received, outstanding balance, and order counts by status.
5. Dashboard labels currency, date range, and metric basis.
6. Admin can open source records to investigate a figure.

**Financial definition:** Order value must not be presented as cash received. “Payments received” includes only verified captured/settled amounts according to the provider reconciliation policy. Outstanding balance is based on approved order total minus verified payments and recorded adjustments.

**Related requirements:** FR-ADMIN-010 to FR-ADMIN-013.

## 18. WF-MOB-001 — Customer Journey on Android

**Primary actor:** Customer

1. Customer opens the Android app.
2. Customer registers/logs in.
3. Customer browses and configures catalogue offerings.
4. App sends configuration to the backend for validation and price calculation.
5. Customer submits quotation request or eligible direct order.
6. Customer responds to quotations and confirms quote-derived orders where applicable.
7. Customer pays after order approval using Card/Koko when available.
8. Customer views payment status, order history, and production progress.
9. App displays configured push notifications, subject to user permission.

**Consistency requirement:** Android must use the same backend as web. It must not independently calculate the authoritative price or trust a payment redirect as proof of success.

**Release note:** Android is planned after the web workflow is established; it is not required to implement a second backend.

## 19. Workflow Diagrams

### 19.1 Direct order and production flow

```mermaid
flowchart TD
    A([Browse catalogue]) --> B[Select and configure offering]
    B --> C[Backend validates configuration]
    C --> D{Automatically priceable?}
    D -->|No| Q[Submit quotation request]
    D -->|Yes| E{Offering route permits direct order?}
    E -->|No| Q
    E -->|Yes| F[Review server-calculated price]
    F --> G[Customer submits order]
    G --> H[Admin reviews order]
    H --> I{Approved?}
    I -->|No| J[Reject with reason]
    I -->|Yes| K[Set full/advance payment terms]
    K --> L[Customer pays with Card/Koko]
    L --> M{Provider payment verified?}
    M -->|No| N[Keep payment pending/failed; do not start production]
    M -->|Yes| O[Production: Not Started]
    O --> P[In Production]
    P --> R[Production Completed]
    R --> S[Remaining balance due, if any]
```

### 19.2 Quotation to order flow

```mermaid
flowchart TD
    A[Customer submits quote request] --> B[Admin reviews request]
    B --> C[Admin issues quotation version]
    C --> D{Customer response}
    D -->|Decline| E[Close as declined]
    D -->|Request revision| B
    D -->|Accept| F[Show order confirmation]
    F --> G{Customer confirms order?}
    G -->|No| H[Keep accepted quote; no order yet]
    G -->|Yes| I[Create order from accepted quote snapshot]
    I --> J[Admin reviews order]
    J --> K[Approve/reject and follow order payment flow]
```

### 19.3 Independent business states

```mermaid
flowchart LR
    A[Order review state] --- O[Order record]
    P[Payment state] --- O
    R[Production state] --- O
    A1[Submitted / Approved / Rejected / Cancelled] --- A
    P1[Pending / Partial / Paid / Failed] --- P
    R1[Not Started / In Production / Completed] --- R
```

## 20. Decisions Requiring Business Approval

See the full decision register in [01-project-charter.md](01-project-charter.md) and Section 12 of [02-srs.md](02-srs.md). Highest priority items are:

- Exact launch catalogue and product/service offering types.
- Per-offering route and products that require quotation.
- Quotation validity period and commercial terms.
- Advance amount/percentage, remaining-balance due point, currency, taxes, discounts, and fees.
- Payment provider details and refund policy.
- File size/count/retention rules and storage provider.
- Production lifecycle and permitted transition actors.
- Admin access/MFA policy.
- Guest access policy and customer account verification.
- Web/Android release sequence and Android OS support baseline.

---

**Revision 0.3:** Reworked workflows to use a coherent recommended MVP sequence: configurable order routes, server-side pricing, immutable quotation versions, explicit quote-to-order confirmation, Admin approval before payment, verified full/advance payment before production, and production-only tracking.
