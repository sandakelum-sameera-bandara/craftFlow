# CraftFlow — Project Charter

| Field | Details |
|---|---|
| Project | CraftFlow |
| Document ID | CF-DOC-001 |
| Version | 0.3 |
| Status | Draft — architecture recommendations incorporated; owner approval pending |
| Created | 2026-11-21 |
| Last updated | 2026-11-22 |
| Related documents | [02-srs.md](02-srs.md), [03-user-roles.md](03-user-roles.md), [04-user-workflows.md](04-user-workflows.md), [05-system-architecture.md](05-system-architecture.md) |

> **Purpose:** Establish the business purpose, objectives, scope, stakeholders, technology baseline, and proposed MVP boundaries for CraftFlow. This charter is not a detailed technical specification.

## 1. Project Overview

CraftFlow is a custom printing and product-ordering platform for a business that supplies physical printed products and selected design services. Customers can browse a catalogue, configure product requirements, upload artwork or reference files, receive an automatic price where supported or request a quotation, place orders, pay in full or by an agreed advance, and track production progress.

Authorized administrators manage customers, categories, products, customization options, pricing, quotation requests, orders, payment records, and production progress. The customer experience is delivered through a web application and, in a later release phase, an Android application. Both clients use one shared backend and one authoritative set of business rules.

CraftFlow tracks production progress only. Delivery, dispatch, courier coordination, and shipment tracking are not part of the initial scope.

## 2. Problem Statement

Custom printing and design orders often require customers and staff to exchange specifications, artwork, prices, quotations, approvals, payment information, and production updates across disconnected channels. This can result in incomplete specifications, repeated clarification, inconsistent prices, misplaced files, delayed quotation responses, and poor order visibility.

CraftFlow aims to centralize the customer-to-production workflow and maintain a consistent record of each product configuration, quotation, order, payment, and production update.

## 3. Vision

Provide a dependable and easy-to-use platform through which customers can specify, quote, order, pay for, and track custom printing products and selected design services, while business staff manage the process from one administration workspace.

## 4. Objectives

1. Publish and maintain a structured catalogue of product categories and offerings.
2. Let customers configure supported product options and upload reference or production files.
3. Calculate prices on the server for supported pricing models and route unsupported/manual pricing cases to quotation.
4. Support product-level direct-order and quotation rules.
5. Maintain quotation requests, issued quotation versions, customer responses, and conversion to orders.
6. Support full and advance payments through Card and Koko, subject to provider integration and merchant eligibility.
7. Let administrators review orders before payment and production proceed under the proposed workflow.
8. Keep payment state separate from order and production state.
9. Let customers view order history and production progress.
10. Provide a customer web experience and an Android application using a shared backend.
11. Give administrators basic operational and financial visibility through a dashboard.

## 5. Scope

### 5.1 Customer Web — Initial Release

- Customer registration, login, Google authentication, logout, and profile management.
- Public catalogue browsing, search, and agreed basic filters.
- Product configuration using a limited set of supported option types.
- Server-side price calculation using supported pricing models.
- Quotation requests for quotation-required or customer-selected quote routes.
- Direct order submission for products/configurations eligible for direct ordering.
- Private upload of supported artwork/reference files.
- View quotation versions and accept, decline, or request revision.
- Confirm an order created from an accepted quotation.
- Full or advance payment when an approved order is eligible for payment.
- Order history, payment summary, and production-only progress tracking.

### 5.2 Administration — Initial Release

- Customer record search and basic account management.
- Category and catalogue item management.
- Configure product type, publication state, order route, options, and allowed values.
- Configure supported pricing rules.
- Review quotation requests and issue/revise quotations with an expiry date.
- Review, approve, or reject submitted orders with a reason where rejected.
- Set an order's payment arrangement and advance amount under the agreed policy.
- View verified payments, outstanding balances, and payment attempts.
- Update production status and review status history.
- View basic order and sales dashboard metrics.
- Use one all-purpose Admin role for the MVP; the authorization implementation should use named permission checks so roles can be separated later.

### 5.3 Android Application — Planned Customer Release

- Customer registration/login.
- Browse categories and offerings.
- Configure supported products/services.
- Upload supported files.
- Submit quotation requests and eligible direct orders.
- Receive supported notifications.
- View quotations, order history, payment state, and production progress.

**Release recommendation:** Deliver the customer web and administration experience first. Deliver Android as a subsequent release using the same versioned backend API. Android remains in the project roadmap; it is not a dependency for validating the first end-to-end business workflow.

### 5.4 Proposed MVP Limitations

The following are deliberately limited in the first release:

- Support physical printing products and selected design services, not an unrestricted universal service marketplace.
- Use predefined customization field types rather than a no-code arbitrary form/rules builder.
- Support fixed, quantity-tier, and fixed-option-add-on pricing. Route unsupported pricing cases to quotation.
- Support one configured catalogue item per order initially. A multi-item shopping cart is deferred unless the business confirms it is essential for launch.
- Use a simple production lifecycle: Not Started, In Production, Production Completed. More granular production stages are deferred.
- Use one Admin role initially. Separate admin teams/roles are deferred.
- Provide basic analytics rather than a full reporting/BI suite.
- Use in-app and transactional email notifications; Android push notifications are included when the mobile release is delivered.
- Begin with PDF, JPG/JPEG, and PNG uploads. File size/count limits must be set before implementation.

### 5.5 Out of Scope for the Initial Release

- iOS application.
- Delivery fulfilment, shipment tracking, courier management, and live GPS tracking.
- Full inventory, warehouse, procurement, and raw-material management.
- Production machine scheduling or a manufacturing resource-planning system.
- Multi-vendor marketplace and supplier onboarding.
- Accounting, payroll, or tax-filing suite.
- AI design generation or automatic artwork editing.
- Advanced analytics, custom report builder, and BI exports.
- General-purpose no-code product configuration and formula engine.
- Automated refund orchestration unless later approved and supported by the selected payment providers.

## 6. Product and Service Model

**Proposed MVP decision:** The catalogue will contain two offering types:

- **PRINT_PRODUCT:** a physical printing product, such as business cards, flyers, brochures, stickers, banners, or similar items.
- **DESIGN_SERVICE:** a selected digital/design service, such as logo design or social-media artwork.

Both can share catalogue, quotation, and order capabilities, but each offering type can define its own permitted customization fields and workflow notes. This avoids treating every service as a physical item while avoiding the complexity of a universal service engine.

The catalogue term **Offering** may be used in domain design to represent either type; customer-facing wording can remain “product” where that is clearer.

## 7. Stakeholders and User Classes

- **Guest:** can browse and configure eligible catalogue offerings; authentication is required before submitting a quotation request or order.
- **Customer:** can submit quotation requests/orders, pay when due, and view only their own records.
- **Administrator:** manages catalogue and operational records. One all-purpose Admin role is proposed for the MVP.
- **Business owner/management:** approves business rules, pricing policy, and operational decisions.
- **Production staff:** perform the work and provide progress updates; whether they use an Admin account or separate role is deferred.
- **Payment providers:** Card gateway and Koko service, subject to merchant onboarding and integration verification.
- **Project team:** product owner, developer(s), tester(s), and deployment/operations support.

## 8. Recommended End-to-End Business Flow

1. A customer or guest browses and configures an offering.
2. The backend validates the configuration and calculates a price when a supported pricing rule exists.
3. The offering's order route controls the available action: direct order, quotation only, or both. A configuration that cannot be priced automatically must use quotation.
4. A submitted quotation request is reviewed by an administrator. The administrator issues a versioned quotation with terms and an expiry date.
5. The customer accepts, declines, or requests a revision. Acceptance opens an order-review/confirmation step; a separate customer confirmation creates the order.
6. A direct or quotation-derived order is reviewed by an administrator and approved or rejected.
7. After approval, the customer pays the full amount or the configured advance using Card or Koko.
8. Production can start only after the required payment condition is verified. The proposed default is that a verified advance or full payment is required before production starts.
9. The remaining balance becomes due when production is marked completed, unless an approved business policy changes this milestone.
10. The customer tracks production progress. No delivery tracking is provided.

This is the recommended MVP workflow, not a claim that every operational policy has already been approved.

## 9. Technology Baseline

The following stack has been selected by the project owner:

| Layer | Technology |
|---|---|
| Customer web | React + TypeScript |
| Customer mobile | React Native + Expo; Android target for now |
| Administration UI | Same React + TypeScript web application, with protected administration routes (MVP recommendation) |
| Backend | Node.js + Express + TypeScript |
| Database | PostgreSQL |
| ORM/data access | Prisma |
| API style | Versioned REST/JSON API (architecture recommendation) |
| File storage | Private object storage; provider to be selected |
| Authentication | Email/password and Google authentication; implementation policy in SRS/architecture |
| Payments | Card and Koko; exact gateway/provider arrangement to be verified |

## 10. Constraints and Dependencies

- Card and Koko integration depends on provider eligibility, merchant onboarding, API access, supported payment flows, settlement, and refund capabilities.
- Currency is assumed to be LKR for planning, but must be confirmed before financial requirements are finalized.
- Tax, discount, fee, and rounding policies must be agreed before final pricing implementation.
- File size/count limits, storage provider, scanning process, and retention policy must be agreed.
- Minimum Android version and supported browser/device baseline must be set before release testing.
- Production status names and transition permissions must be approved before production tracking is accepted.
- Admin MFA and secure token/session handling must be implemented before production use.

## 11. Success Criteria

The initial release will be considered functionally successful when tests demonstrate that:

1. Customers can register/login and access only their own protected records.
2. Guests can browse and configure products but cannot submit a quotation or order without authentication.
3. Active catalogue offerings display valid options and the correct permitted order route.
4. Supported configurations produce a server-calculated price; unsupported cases are routed to quotation.
5. Customers can submit quotation requests, review issued versions, and respond to them.
6. A customer-confirmed accepted quotation can become an order without changing its accepted commercial terms.
7. Administrators can approve/reject orders and record reasons.
8. Full/advance payments are recorded only after server-side provider verification, without duplicate payment events changing the balance twice.
9. Production status changes follow the approved simple lifecycle and are visible to the owning customer.
10. Product/price changes do not silently alter existing quotation/order snapshots.
11. Customer web and Android clients (when released) use the same backend business rules.
12. Basic dashboard totals reconcile to the underlying order and verified payment records.

## 12. Major Risks

| Risk | Mitigation |
|---|---|
| Unclear quotation and payment policy | Approve the business decision register before implementation |
| Overly generic customization/pricing engine | Limit option types and pricing models in MVP; route exceptions to quotation |
| Payment provider constraints | Verify Card/Koko merchant onboarding, webhooks, and transaction flows early |
| Duplicate/forged payment notifications | Verify provider signatures and process webhook events idempotently |
| Unauthorized customer/file access | Enforce resource ownership on every API and private file download |
| Scope expansion across web and mobile | Release web workflow first; add Android against the same API |
| Historical price/quote drift | Store immutable snapshots and quote versions |
| Operational status confusion | Keep order, payment, quotation, and production states separate |

## 13. Proposed Decision Register

The following are recommendations adopted as planning defaults in v0.3. **They remain proposals until the business owner explicitly approves them.**

| ID | Topic | Proposed MVP default | Approval status |
|---|---|---|---|
| PD-01 | Product/service scope | Physical printing products plus selected design services, modeled as distinct offering types | Proposed |
| PD-02 | Product order route | Per offering: Direct only, Quotation only, or Both; unpriceable configurations may use quotation only when the route permits it | Proposed |
| PD-03 | Quote acceptance | Customer accepts, reviews an order confirmation, then explicitly confirms order creation | Proposed |
| PD-04 | Order/payment sequence | Admin approves first; customer then pays full amount or configured advance; production begins after verified required payment | Proposed |
| PD-05 | Advance amount | Admin sets amount or percentage per order/quotation before customer payment; snapshot it when the order/payment terms are confirmed | Proposed |
| PD-06 | Remaining balance | Due when production is marked completed | Proposed |
| PD-07 | Pricing | Fixed, quantity-tier, and fixed option add-on pricing; unsupported rules go to quotation | Proposed |
| PD-08 | Cart/order size | One configured offering per order in MVP; multi-item cart deferred | Proposed |
| PD-09 | Upload formats | PDF, JPG/JPEG, PNG initially; limits and scanning provider TBD | Proposed |
| PD-10 | Production statuses | Not Started → In Production → Production Completed | Proposed |
| PD-11 | Admin role model | One all-purpose Admin role in MVP; permission checks remain explicit and auditable | Proposed |
| PD-12 | Admin security | Mandatory MFA for Admin accounts | Proposed |
| PD-13 | Cancellation | Customer may cancel before admin approval; after approval, request cancellation for admin review; post-production-start cancellation is not self-service | Proposed |
| PD-14 | Notifications | In-app and transactional email; Android push in mobile release | Proposed |
| PD-15 | Analytics | Basic order counts, order value, verified payments, outstanding balance, and status totals with date filters | Proposed |
| PD-16 | Release sequence | Customer/admin web first; Android customer app in a subsequent release | Proposed |
| PD-17 | Guest access | Guest may browse and configure; authentication required to submit quote/order | Proposed |
| PD-18 | Currency | LKR planning assumption; must be confirmed | Needs confirmation |

## 14. Approval

| Role | Name | Approval date | Status |
|---|---|---|---|
| Business owner | TBD | TBD | Pending |
| Project owner | TBD | TBD | Pending |

---

**Revision 0.3:** Added the selected technology stack, recommended MVP scope, staged web/Android release, clarified offering types, and incorporated the senior architecture review recommendations as proposed decisions pending owner approval.
