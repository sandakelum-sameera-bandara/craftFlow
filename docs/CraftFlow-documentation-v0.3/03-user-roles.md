# CraftFlow — User Roles and Permissions

| Field | Details |
|---|---|
| Project | CraftFlow |
| Document ID | CF-DOC-003 |
| Version | 0.3 |
| Status | Draft — one Admin role proposed for MVP; approval pending |
| Last updated | 2026-11-22 |
| Related documents | [01-project-charter.md](01-project-charter.md), [02-srs.md](02-srs.md), [04-user-workflows.md](04-user-workflows.md) |

> **Purpose:** Define who can use CraftFlow, what each actor may do, and the authorization boundaries the backend must enforce. A visible button or hidden screen is not a security control; permissions must be checked by the API.

## 1. Role Model Overview

The MVP uses three access classes:

1. **Guest** — unauthenticated visitor; can browse and configure eligible catalogue offerings but cannot submit a quotation or order.
2. **Customer** — authenticated user who manages their profile and their own quotations, orders, payments, files, and production progress.
3. **Admin** — authenticated privileged operator who manages catalogue and business operations.

**MVP recommendation:** Use one all-purpose Admin role to avoid introducing an unnecessary role-management subsystem before the business requires it. Implement explicit permission checks in the backend (for example `catalogue.manage`, `quotation.manage`, `order.review`, `production.update`, `payment.view`, `analytics.view`, `admin.access`) so permissions can later be split across operational roles without redesigning every API route.

Admin MFA is proposed as mandatory. The MFA method and identity-provider implementation must be selected before release.

## 2. Role Definitions

### 2.1 ROLE-GUEST — Guest

**Description:** A person who has not authenticated.

**Allowed actions:**
- View active public categories and offerings.
- Search and filter the public catalogue using supported filters.
- View public offering details and public pricing information.
- Configure an offering where guest configuration is enabled.
- Request a server-side indicative price for a supported configuration.
- Start registration or login.

**Restrictions:**
- Cannot submit a quotation request.
- Cannot create, confirm, or modify an order.
- Cannot view customer profile, quotation, order, payment, or private file records.
- Cannot access administration routes or APIs.

**Rationale:** Allowing catalogue exploration before registration reduces friction. Require authentication when the user is ready to create a business record.

### 2.2 ROLE-CUSTOMER — Customer

**Description:** An authenticated customer account.

**Allowed actions:**
- Register, log in, log out, and authenticate through Google according to the account-linking policy.
- View and update permitted profile information.
- Browse, search, filter, and configure active offerings.
- Upload supported files to their own quotation request/order.
- Request a quotation when the offering route permits it.
- View their own quotation requests and issued versions.
- Accept, decline, or request a revision to a valid issued quotation.
- Confirm an order after accepting a quotation.
- Submit direct orders when the offering route and configuration permit it.
- View their own orders, order snapshots, payment summaries, and production progress.
- Pay a due amount using Card or Koko, if available for the transaction.
- Pay an outstanding balance when it becomes due.
- Request cancellation within the allowed order state/policy.

**Restrictions:**
- Cannot access another customer's records or files.
- Cannot approve/reject orders or update production progress.
- Cannot change catalogue data, options, or pricing rules.
- Cannot mark a payment as successful.
- Cannot access administrator analytics or management endpoints.

### 2.3 ROLE-ADMIN — Administrator

**Description:** A privileged business operator. The MVP recommendation is one Admin role with all required operational permissions.

**Allowed actions:**
- Search and view customer records required for operations; suspend/reactivate accounts if that policy is approved.
- Create/update/activate/deactivate categories and offerings.
- Configure offering type, option fields, allowed values, order route, and supported pricing rules.
- Review quotation requests and issue/revise quotation versions.
- Review submitted orders and approve/reject them with a reason when rejected.
- Set an order's full/advance payment arrangement and advance amount under the approved policy.
- View verified payment records, failed/pending attempts, and outstanding balances.
- Update production status within the approved lifecycle.
- View the basic order/sales dashboard.
- Access customer-uploaded files only when needed to process the linked quotation/order.
- Review audit events appropriate to operations.

**Restrictions and safeguards:**
- Admin privileges must never be granted through public customer registration.
- Admin accounts require MFA under the proposed policy.
- Administrative APIs must check permissions server-side.
- High-impact actions (price changes, quote issuance/revision, order approval/rejection, payment reconciliation, production updates, account suspension) must be auditable.
- An Admin must not mark a payment successful solely based on a customer screenshot or browser redirect; payment state must be provider-verified or reconciled through an approved documented procedure.
- Customer files and payment data must be limited to legitimate business purposes.

## 3. Permission Matrix

Legend: **Allow** = permitted; **Own** = customer's own records only; **Conditional** = subject to route/current state; **Deny** = not permitted.

| Capability | Guest | Customer | Admin |
|---|---|---|---|
| View active public catalogue | Allow | Allow | Allow |
| Search/filter catalogue | Allow | Allow | Allow |
| Configure an offering | Allow where enabled | Allow | Allow for administration/testing |
| Request indicative price | Allow where supported | Allow | Allow for administration/testing |
| Register/login | Allow | Allow | Allow through controlled Admin onboarding |
| View/update own profile | Deny | Own | Own; limited support access |
| Upload files | Deny | Own transaction only | Access linked files for business processing |
| Submit quotation request | Deny | Conditional on offering route | Create/manage on behalf only if required |
| View quotation | Deny | Own | Allow |
| Accept/decline/request revision | Deny | Own, valid current version | Issue/revise/manage; cannot impersonate customer response |
| Submit direct order | Deny | Conditional on route/configuration | Create/manage only if operationally required |
| Confirm quote-derived order | Deny | Own accepted quote | No customer response impersonation |
| View order/history | Deny | Own | Allow |
| Approve/reject order | Deny | Deny | Allow |
| Cancel before approval | Deny | Own, subject to policy | Allow/manage |
| Update production | Deny | Deny | Allow |
| Initiate full/advance payment | Deny | Own, when due | Cannot fabricate provider success |
| View payment details | Deny | Own summary/reference/status | Allow within business need |
| View outstanding balance | Deny | Own | Allow |
| Manage categories/offerings/options/prices | Deny | Deny | Allow |
| View basic analytics | Deny | Deny | Allow |
| Manage Admin accounts/permissions | Deny | Deny | Designated authority only; MVP policy to be confirmed |

## 4. Role Assignment and Account Rules

1. A successfully registered public account receives Customer access by default.
2. Guest is an unauthenticated access state, not a persisted customer role.
3. Admin access is created or granted only through a controlled process by the business owner/designated authority.
4. Google authentication must validate the identity token on the backend. Account linking by matching email must follow an explicit verified-email policy; it must not blindly merge identities.
5. Suspended/deactivated accounts must not perform protected customer actions even if they hold an unexpired client token.
6. Role/permission changes and Admin account changes must be audited.
7. Authorization must be checked for each action and each referenced record, not only when a user signs in.

## 5. Data Ownership and Access Boundaries

| Data | Guest | Customer | Admin |
|---|---|---|---|
| Public catalogue | Read active data | Read active data | Manage all catalogue data |
| Customer profile | No access | Own profile | Limited operational access |
| Quotation request/version | No access | Own records | Manage for business processing |
| Order and configuration snapshot | No access | Own records | Manage operationally |
| Uploaded files | No access | Own transaction files | Access only for linked business processing |
| Payment record | No access | Own payment summary and references | View/reconcile according to policy |
| Production history | No access | Own order | Update/view all operational records |
| Pricing rules | No edit access; only returned price | No edit access; only returned price | Manage rules |
| Audit log | No access | No access | Authorized operational/security access |

## 6. Required Backend Authorization Checks

For every customer request that references a quotation, order, payment, or file, the backend must verify:

1. The caller has a valid authenticated customer identity.
2. The target record exists and is not in a state that forbids the action.
3. The target record belongs to that customer or an explicitly permitted relationship grants access.
4. The requested action is valid for the current business state.
5. Any referenced offering and configuration are valid for the transaction.
6. The action does not bypass payment verification, quote expiry, or production transition rules.

For every Admin request, the backend must verify:

1. The caller is authenticated as an active Admin.
2. The caller has completed the required MFA step under the Admin authentication policy.
3. The caller has the permission required for the action.
4. The record is in a state that permits the action.
5. Sensitive actions are recorded in the audit log.

For every private file download, the backend must additionally verify the caller's relationship to the linked customer/quotation/order and issue only a short-lived access mechanism.

## 7. Future Admin Role Separation

The following roles may be introduced after the MVP if operational volume requires separation. They are not part of the initial role model:

| Possible future role | Potential responsibility |
|---|---|
| Super Admin | Manage Admin accounts, permissions, and global configuration |
| Catalogue Manager | Manage categories, offerings, customization, and prices |
| Quotation Officer | Review quote requests and issue quotations |
| Order Manager | Review orders and handle customer order operations |
| Production Staff | View assigned production work and update allowed statuses |
| Finance Staff | Review payment records and perform approved reconciliation/refund actions |

## 8. Security and Audit Requirements

- Enforce least-privilege access and deny by default.
- Never rely on frontend route guards or hidden buttons as authorization.
- Apply ownership checks to nested resources and file download endpoints to prevent IDOR/BOLA vulnerabilities.
- Require MFA for Admin under the proposed policy.
- Apply rate limits to login, password reset, upload initiation, and payment initiation.
- Do not expose private file URLs as permanent public links.
- Do not log passwords, secrets, token values, card numbers, CVV, or unnecessary sensitive personal data.
- Audit price changes, quote issue/revisions, order approval/rejection, payment reconciliation, production status updates, customer suspension, and Admin permission changes.

## 9. Related Workflows

See [04-user-workflows.md](04-user-workflows.md) for end-to-end actions and state transitions.

## 10. Decisions Requiring Approval

- Confirm required customer profile and registration fields.
- Confirm whether email verification is mandatory.
- Select the Admin MFA method and controlled Admin onboarding process.
- Confirm whether customer account suspension is included in the MVP.
- Confirm what Admin may edit/view in a customer profile.
- Confirm who may access uploaded artwork and whether file access should be recorded per download.
- Confirm whether any operational staff need restricted access before launch; if yes, define the minimum split.
- Confirm account deletion/deactivation and data-retention rules.

---

**Revision 0.3:** Replaced the undecided Admin role menu with one proposed Admin role for the MVP, documented explicit server-side permission boundaries, added Admin MFA recommendation, and clarified guest/customer access.
