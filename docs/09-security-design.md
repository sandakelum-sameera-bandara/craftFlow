# CraftFlow — Security Design

| Field | Details |
|---|---|
| Project | CraftFlow |
| Document ID | CF-DOC-009 |
| Version | 0.1 |
| Status | Draft — aligned with SRS v0.3; security and business-policy approvals pending |
| Last updated | 2026-12-02 |
| Related documents | [01-project-charter.md](01-project-charter.md), [02-srs.md](02-srs.md), [03-user-roles.md](03-user-roles.md), [04-user-workflows.md](04-user-workflows.md), [05-system-architecture.md](05-system-architecture.md), [06-database-design.md](06-database-design.md), [07-use-cases-and-business-rules.md](07-use-cases-and-business-rules.md), [08-api-design.md](08-api-design.md), [10-requirements-traceability.md](10-requirements-traceability.md) |

> **Document status:** This document defines the proposed security design for the CraftFlow MVP. Requirements marked **Proposed**, **TBD**, or **subject to provider selection** must not be treated as approved implementation policy until the relevant owner decision is recorded. The backend remains the authority for authentication, authorization, pricing, payment verification, and business-state transitions.

## 1. Introduction

### 1.1 Purpose

The purpose of this document is to define how CraftFlow protects user accounts, personal information, business records, uploaded files, payment-related data, application interfaces, and administrative operations.

It translates the security requirements in the SRS and the access boundaries in the User Roles and Permissions document into practical controls for the web application, Android application, backend API, PostgreSQL database, object storage, and external integrations.

### 1.2 Security Objectives

CraftFlow security controls should:

1. Prevent unauthorised access to customer and administrative functions.
2. Ensure customers can access only their own protected records and files.
3. Protect passwords, session credentials, provider credentials, and other secrets.
4. Validate all untrusted input on the backend.
5. Keep uploaded artwork private and prevent unauthorised downloads.
6. Accept payment success only after trusted provider verification.
7. Preserve the integrity of quotations, orders, payments, and production history.
8. Record security-sensitive administrative and business operations for investigation.
9. Avoid disclosing secrets, internal implementation details, or unnecessary personal information through errors and logs.

### 1.3 Security Principles

- **Server-side authority:** The backend determines the authenticated identity, permissions, valid price, payment outcome, and permitted business-state transitions.
- **Deny by default:** Access is denied unless an explicit rule permits the action.
- **Least privilege:** Users and service credentials receive only the access required for their responsibilities.
- **Object-level authorization:** Permission checks apply to the requested record and its relationships, not only to the endpoint or role.
- **Defence in depth:** Authentication, authorization, validation, storage controls, rate limiting, and monitoring work together.
- **Secure-by-default storage:** Customer files and secrets are private unless an explicitly approved access mechanism is used.
- **Auditable operations:** Sensitive business and administrative actions create appropriate audit records.

### 1.4 Scope and Trust Boundaries

The security design covers the React web client, React Native/Expo Android client, Node.js/Express API, PostgreSQL database accessed through Prisma, private object storage, Google authentication, Card and Koko payment integrations, and configured notification services.

The following are separate trust boundaries:

- **Client applications:** Treat all client-provided data, identifiers, prices, role claims, and success messages as untrusted.
- **Backend API:** Enforces identity, permission, validation, and business rules. A request is not trusted merely because it came from the CraftFlow user interface.
- **PostgreSQL:** Accessible only by the backend through controlled database credentials; clients must never connect directly.
- **Object storage:** Private by default. Access is mediated by backend authorization and a controlled temporary access mechanism.
- **External providers:** Google, Card, Koko, email, and storage services are external dependencies. Validate their responses and callbacks according to their documented verification mechanisms.

## 2. Assets to Protect

| Asset | Examples | Main security concern |
|---|---|---|
| Customer accounts | Email, password hash, Google identity association, account state | Account takeover or unauthorised account changes |
| Administrator accounts | Admin identity, permissions, MFA/session state | Privilege escalation and unauthorised business operations |
| Session credentials | Access tokens, refresh tokens, session identifiers, reset tokens | Credential theft, replay, or session misuse |
| Personal information | Names, email addresses, phone numbers, profile information | Unauthorised disclosure or modification |
| Quotations | Customer specifications, prices, terms, versions, responses | Disclosure, tampering, or unauthorised acceptance |
| Orders | Customer details, product configuration, commercial snapshots, order history | Unauthorised access or changes to agreed terms |
| Artwork files | PDF, JPG/JPEG, PNG and associated metadata | Data leakage, malicious files, or cross-customer access |
| Payment information | Payment attempts, references, amounts, currency, provider results | Forged payment success, duplicate processing, or disclosure |
| Catalogue and pricing | Products/offerings, options, publication state, pricing rules | Unauthorised changes or misleading customer prices |
| Production records | Current status, status history, operational notes | Unauthorised or invalid status changes |
| Application secrets | Database credentials, Google credentials, token secrets, payment keys | Service compromise if exposed |
| Logs and backups | Audit records, application logs, database backups | Sensitive-data leakage or loss of evidence/data |

## 3. Authentication

Authentication establishes the identity of the person or service making a request. Authentication alone does not grant permission to access every resource.

### 3.1 Registration

1. Public registration creates a **Customer** account only.
2. The backend validates all registration fields against the approved registration schema.
3. The backend checks duplicate or conflicting account identifiers and returns a safe response.
4. A submitted role, permission, account status, or administrator flag from the client must be ignored or rejected. Public registration must never grant Admin privileges.
5. Passwords are hashed before they are stored. Plaintext passwords must never be written to PostgreSQL, logs, analytics, or error reports.
6. The system must not mark an account as email-verified unless the configured verification process has succeeded.
7. Registration field requirements and whether email verification is mandatory remain open decisions.

**Admin onboarding:** Admin access must be granted through a controlled process by the business owner or designated authority. It must not be available through public registration. The detailed onboarding and recovery procedure requires approval.

### 3.2 Login

- Email/password login verifies the supplied password against the stored password hash on the backend.
- Google authentication must be verified by the backend. The backend must validate the identity token's signature, issuer, audience, expiry, and required claims using Google's supported verification process.
- The backend must check whether the account is active before granting protected access. Suspended or deactivated accounts must not be able to perform protected actions.
- Error messages must not reveal whether an email address exists or which part of a credential was incorrect where that disclosure could assist account enumeration.
- Login and Google authentication endpoints must have appropriate rate limits and abuse controls.
- Account linking by email must follow an approved verified-email policy. The system must not blindly merge accounts based only on an unverified email claim.

### 3.3 Password Hashing

- Passwords must be stored using a modern, deliberately slow password-hashing algorithm with a unique salt and suitable work parameters.
- **Implementation recommendation:** Evaluate Argon2id as the preferred password-hashing option. The exact algorithm, library, parameters, and migration policy must be selected and recorded before implementation.
- Password hashing and verification must use a maintained library; custom cryptographic implementations are not permitted.
- Passwords must never be stored or logged in plaintext.
- Password reset, if included, must use single-use, expiring reset credentials. The reset mechanism and email verification policy remain to be finalized.

### 3.4 Session / Token Management

The architecture and API documents identify session/token authentication but do not yet select the exact mechanism. The implementation must choose and document one consistent strategy for web and mobile clients.

Minimum controls:

- Authentication credentials must be transmitted only over HTTPS in deployed environments.
- Session/access credentials must have defined expiry and must not be placed in URLs.
- Refresh credentials, where used, must be protected, rotated on use, and revocable. Reuse of an invalidated refresh credential should be detected and handled safely.
- Browser storage must not expose long-lived credentials to ordinary JavaScript. If cookie-based sessions are selected, use appropriate `HttpOnly`, `Secure`, and `SameSite` attributes and implement CSRF protection where required by the chosen cookie and cross-origin design.
- The Android application must store credentials using an appropriate platform-protected secure storage mechanism rather than ordinary unencrypted application storage.
- Access credentials and refresh credentials must not be included in application logs, crash reports, analytics events, or support messages.
- The backend must obtain the authenticated identity from verified session/token context, never from a client-supplied `userId`, role, or permission field.
- Admin sessions must apply the approved MFA policy. Mandatory Admin MFA is proposed in the SRS and requires owner approval and selection of an MFA method.

The current database design does not define session, refresh-token, reset-token, or MFA persistence entities. Add the necessary schema or select a managed identity/session mechanism once the authentication design is approved.

### 3.5 Logout

- Logout must invalidate or revoke the applicable server-side session or refresh credential.
- The client must clear its locally held authentication state and protected cached data as appropriate.
- If access tokens are self-contained, the design must specify how logout, account suspension, and credential compromise affect already-issued tokens. A client-side token deletion alone does not revoke a copied token.
- Logout must not expose the credential being revoked in the response or logs.

## 4. Authorisation

Authorisation determines whether an authenticated actor may perform a specific operation on a specific resource in its current state.

### 4.1 User Roles

The proposed MVP access classes are:

| Actor / role | Description | Access boundary |
|---|---|---|
| Guest | Unauthenticated visitor | Public active catalogue and permitted configuration/indicative pricing only |
| CUSTOMER | Authenticated customer account | Own profile, quotations, orders, payment summaries, and linked files |
| ADMIN | Authenticated administrator | Permitted business-wide operational and administrative functions |

An unauthenticated Guest is an access state, not a persisted customer role. Public registration creates a Customer account. One all-purpose Admin role is proposed for the MVP; separate operational Admin roles are deferred.

### 4.2 Role-Based Access Control

- All protected API endpoints must authenticate the caller before performing the requested operation.
- The backend must check the caller's role and, where appropriate, a named permission before executing administrative functions.
- Use explicit permission checks such as `catalogue.manage`, `quotation.manage`, `order.review`, `production.update`, `payment.view`, `analytics.view`, and `admin.access`. The exact permission catalogue must be finalized in implementation.
- Authorization must be enforced by the backend. Frontend route guards, disabled buttons, or hidden navigation are usability controls only and are not security controls.
- Unknown roles, missing permission context, and invalid authentication state must be denied by default.
- High-impact operations must be auditable.

### 4.3 Resource Ownership

For every customer request referencing a quotation, order, payment, or artwork file, the backend must:

1. Identify the customer from the verified authentication context.
2. Load the target resource and its relevant parent relationships.
3. Verify that the resource belongs to that customer or that a specifically authorised relationship grants access.
4. Verify that the requested action is permitted in the resource's current state.
5. Validate any related offering, option, file, or payment reference.
6. Apply the operation transactionally where multiple related records must change together.

Do not rely on a customer ID supplied in the URL, request body, query string, or uploaded metadata as proof of ownership. Apply ownership checks to nested resources and file-download operations to prevent insecure direct object reference/object-level authorization vulnerabilities.

### 4.4 Permissions Matrix

The following matrix describes the proposed MVP access policy. `Own` means the authenticated customer may access only their own records. `Conditional` means the operation is allowed only when the route, resource state, and applicable business policy permit it.

| Feature | Guest | CUSTOMER | ADMIN |
|---|---|---|---|
| Browse active public products/categories | Allow | Allow | Allow |
| Search and filter public catalogue | Allow | Allow | Allow |
| Configure an offering / request indicative price | Allow where enabled | Allow | Allow for operational review/testing |
| Register as a customer / log in | Allow | Allow | Controlled Admin onboarding only |
| View or update own profile | Deny | Own | Own; limited support access subject to policy |
| Submit quotation | Deny | Conditional | Only on behalf of a customer if explicitly authorised and audited |
| View quotation | Deny | Own | Allow for business processing |
| View all quotations | Deny | Deny | Allow |
| Accept, decline, or request revision | Deny | Own, current and eligible version only | Cannot impersonate the customer's response |
| Submit direct order | Deny | Conditional on route and valid price/configuration | Only on behalf of a customer if explicitly authorised and audited |
| View order/history | Deny | Own | Allow |
| Approve or reject order | Deny | Deny | Allow |
| Request cancellation | Deny | Own, subject to order state/policy | Review/manage where policy requires |
| Initiate payment | Deny | Own, when an amount is due | Cannot fabricate provider success |
| View payment information | Deny | Own summary and references | Allow within business need |
| Manage products/offerings | Deny | Deny | Allow |
| Manage categories | Deny | Deny | Allow |
| Manage options and pricing rules | Deny | Deny | Allow |
| Update production status | Deny | Deny | Allow within permitted transitions |
| View production progress | Deny | Own | Allow |
| View business analytics | Deny | Deny | Allow |
| Access audit records | Deny | Deny | Authorised Admin access only |
| Manage Admin users/permissions | Deny | Deny | Designated authority only; MVP policy TBD |

## 5. Input Validation

All client input is untrusted, including data submitted by authenticated customers and administrators. Validation must occur on the backend before the data is used in business logic or database operations. Frontend validation is supplementary and exists primarily to improve usability.

### 5.1 Request Body

Validate request bodies against endpoint-specific schemas. Checks should include:

- Required and permitted fields only.
- Correct data types, lengths, formats, and enumerated values.
- Email, phone, identifier, and other field formats where applicable.
- Positive integer quantities and configured quantity limits.
- Valid offering/product, option, and option-value relationships.
- Allowed quotation, order, payment, and production actions for the current state.
- Non-negative monetary values, supported currency, and server-calculated totals.
- Valid file identifiers associated with the authenticated customer and intended transaction.

Reject unexpected fields or explicitly map accepted fields into domain objects. Never pass an entire client request body directly into a Prisma create/update operation.

### 5.2 Path Parameters

- Validate resource identifiers against the expected format (UUID for the current database design).
- Reject malformed identifiers before performing database operations.
- After identifier validation, perform resource-level authorization and state checks.
- Avoid returning details that reveal the existence of another customer's private resource. Apply a consistent 403/404 policy and document it for the API.

### 5.3 Query Parameters

- Validate page numbers, page sizes, sorting fields, sort direction, filters, and date ranges.
- Apply a server-defined maximum page size and bounded query behaviour.
- Allowlist fields that may be used for sorting or filtering; do not concatenate arbitrary client-provided field names into database queries.
- Validate date formats and ensure start/end ranges are logically valid.
- Apply rate limits to expensive search and administrative query operations where appropriate.

### 5.4 File Uploads

Validate uploaded files using the controls in Section 7. Validation must include the authenticated user, upload purpose, file count, size, extension, declared MIME type, detected content type, and permitted transaction association. A filename or browser-provided MIME type is not proof that the file content is safe.

## 6. API Security

### 6.1 HTTPS

- All deployed client-to-API and provider callback/webhook communication must use HTTPS/TLS.
- HTTP must not be used to transmit passwords, session credentials, private file access credentials, or payment information.
- Production deployments must use valid certificates and an approved TLS configuration.
- Local development exceptions must not be copied into production configuration.

### 6.2 Rate Limiting

Apply rate limits and abuse controls to at least:

- Registration, login, and Google authentication.
- Password reset and verification operations if enabled.
- Upload initiation and file-related operations.
- Payment initiation.
- Resource-intensive search and listing endpoints.
- Provider webhook endpoints, using provider-aware verification and safe retry handling rather than blindly rejecting legitimate provider retries.

Rate limits should consider both source and account/resource context where appropriate. Responses must not reveal internal rate-limit implementation details.

### 6.3 CORS

- Configure an explicit allowlist of trusted web application origins for deployed environments.
- Do not use a wildcard origin with credentialed requests.
- Allow only the HTTP methods and headers needed by the clients.
- Do not treat CORS as authentication or authorization; non-browser clients can call the API directly.
- If cookies are used, configure credential handling and CSRF protection consistently with the selected session design.

### 6.4 Secure Error Handling

- Return a consistent API error structure (see Section 8).
- Do not return stack traces, SQL statements, database connection details, provider secrets, filesystem paths, token values, or internal implementation details.
- Use appropriate HTTP status codes while maintaining a consistent policy for inaccessible private resources.
- Log detailed diagnostic information on the server with a correlation/request identifier, subject to the logging controls in Section 6.8.
- Errors must not claim that registration, order submission, payment, quotation acceptance, or a status update succeeded unless the authoritative operation was committed.

### 6.5 Secret Management

The following must remain server-side and outside source control and client bundles:

- Database credentials and connection strings.
- Google OAuth/client secrets and any backend verification configuration that is secret.
- Token-signing keys, session secrets, and encryption keys.
- Card and Koko API credentials, webhook secrets, and provider authentication data.
- Object-storage credentials and privileged access keys.
- Email and notification service credentials.

Use environment-specific secret configuration or an approved secrets manager. Restrict access to secrets, rotate them when exposed or when policy requires, and never commit real `.env` files or credentials to the repository. Example environment files must contain placeholders only.

### 6.6 Database Access

- PostgreSQL must not be directly accessible from web or mobile clients.
- Only the backend should connect to the database through Prisma and controlled database credentials.
- Use parameterized ORM queries and avoid unsafe raw SQL. Where raw SQL is necessary, use parameterized statements and review it for injection risk.
- Use database transactions for multi-record business operations such as quotation-to-order conversion and payment reconciliation.
- Apply database constraints for enforceable invariants, including unique identifiers and non-negative/positive values where supported by the migration strategy.
- The application database account should have only the permissions needed by the application. Administrative database credentials must not be used by normal application runtime code.
- Protect backups and restrict access to database administration tools.

### 6.7 Protection Against Mass Assignment

Mass assignment occurs when the backend copies client-provided fields directly into a database record or domain object. This could allow a user to change protected fields such as `role`, `is_active`, `user_id`, payment status, order approval status, price, or production status.

Controls:

1. Define an explicit allowlist of fields for every create/update endpoint.
2. Map validated request fields into the service input object; do not pass `req.body` directly to Prisma.
3. Set protected fields on the backend using the authenticated identity and business logic.
4. Use dedicated DTO/schema definitions for customer actions and Admin actions.
5. Test attempts to submit extra fields such as `role: "ADMIN"`, `is_active: true`, `payment_status: "SUCCESS"`, or `total_amount`.

### 6.8 Logging, Audit, and Monitoring

- Record security-relevant events, including login failures, account suspension/reactivation, Admin access changes, denied privileged actions, and relevant authentication events.
- Record high-impact business actions identified by the SRS: price changes, quotation issuance/revision, order approval/rejection, payment reconciliation, production updates, and Admin access changes.
- Audit entries should identify the actor, action, target record, timestamp, and an appropriate outcome or reason. Do not store passwords, raw tokens, card numbers, CVV values, provider secrets, or unnecessary personal data in audit records.
- Application logs should use correlation identifiers and support investigation without exposing sensitive payloads.
- Define log access, retention, alerting, and incident-response procedures before production launch.

### 6.9 Payment Interface Security

- A payment redirect or message from the browser/app must never be treated as proof of payment.
- Verify provider callbacks/webhooks using the selected provider's signature, authentication mechanism, or server-side transaction-verification API.
- Verify the provider transaction reference, internal payment reference, order association, amount, and currency before recording success.
- Process provider events idempotently so retries or duplicate events cannot increase the paid balance more than once.
- Keep payment state separate from order-review and production state.
- Never store raw card numbers or CVV values. Use the provider's hosted/secure payment flow where supported.
- Provider-specific verification, callback, settlement, and retry details must be confirmed when Card and Koko providers are selected.

## 7. File Upload Security

CraftFlow stores actual customer-uploaded files in private object storage. PostgreSQL stores file metadata and storage references in `ArtworkFile` records.

### 7.1 Permitted Files

The proposed initial formats are PDF, JPG/JPEG, and PNG. This format list is proposed in the Project Charter and SRS and requires business/implementation approval. Maximum file size, total transaction size, and file-count limits remain TBD.

### 7.2 Upload Controls

1. Require authentication for customer uploads.
2. Verify that the user is allowed to attach a file to the specified quotation/order draft or transaction.
3. Enforce configured per-file, total-size, and file-count limits on the backend.
4. Validate extension, declared MIME type, and detected file content; reject mismatches and unsupported formats.
5. Generate a safe, unique storage key. Do not use an untrusted original filename as the storage path.
6. Store files in a private bucket/container with public access disabled.
7. Store only necessary metadata and the private storage reference in PostgreSQL.
8. Scan or quarantine files before making them available to staff if the selected security service supports this. Malware-scanning provider and workflow remain TBD; the SRS currently marks scanning as Should.
9. Do not return permanent public file URLs.
10. Display upload success only after the backend confirms the file has been stored and accepted under the applicable validation policy.

### 7.3 Download and Access Controls

- Check the caller's identity, role, ownership relationship, linked quotation/order, and record state before allowing a download.
- Customers may download only files associated with their own transactions.
- Admins may access files only for legitimate linked business processing.
- Use a short-lived signed URL or equivalent controlled file-delivery mechanism after authorization. The expiry duration must be selected during implementation.
- Avoid exposing storage credentials, unrestricted bucket paths, or permanent public links.
- Apply safe response headers and content disposition when serving files.

### 7.4 File Association and Deletion

- Each file must be associated with the uploading customer and the intended quotation item or order item.
- The initial database design allows nullable `quotation_item_id` and `order_item_id` references and states that a file should not be attached to both item stages simultaneously unless a later workflow permits it. Backend validation must enforce the approved attachment rule.
- A file must not be reassigned to another customer by changing a client-supplied identifier.
- Deletion must respect quotation/order history and retention policy. Coordinate object deletion with database updates so that records do not silently point to missing files.
- File retention, customer deletion, and anonymisation policy require business approval.

## 8. Error Response Format

CraftFlow API errors should follow the response contract in `08-api-design.md`.

### 8.1 Standard Validation Error

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "A valid email address is required"
    }
  ]
}
```

### 8.2 General Error

```json
{
  "success": false,
  "message": "You are not authorized to perform this action"
}
```

### 8.3 Security Rules for Errors

- Use `400` for malformed request data, `401` for missing/invalid authentication, `403` for authenticated but forbidden actions, `404` for missing or intentionally undisclosed resources, `409` for state conflicts, `413` for oversized uploads, `415` for unsupported media types, `422` for semantically invalid business data, `429` for rate-limit responses, and `500` for unexpected server errors, according to the API contract.
- Do not include passwords, tokens, secrets, raw payment data, SQL/database messages, stack traces, internal file paths, or provider credentials.
- Error text must not expose whether another customer owns a private record.
- Include a correlation identifier where useful for support and investigation, without exposing sensitive internal data.
- Ensure a failed notification does not reverse a successfully committed business operation, and an unverified provider response does not create a successful payment state.

## 9. Security Risks and Mitigations

| Risk | Potential impact | Mitigation / verification |
|---|---|---|
| Weak or stolen customer credentials | Account takeover | Modern password hashing, secure session handling, rate limits, safe reset process, and login monitoring |
| Admin account compromise | Unauthorised catalogue, quotation, order, or production changes | Controlled Admin onboarding, proposed mandatory MFA, least privilege, audit logging, and session revocation |
| Public registration privilege escalation | Customer gains Admin access | Force Customer role on the backend; reject or ignore client role fields; test mass-assignment attempts |
| Broken object-level authorization / IDOR | Access to another customer's quotation, order, payment, or file | Derive identity from authentication context and check ownership on every protected resource and nested route |
| Forged or replayed payment callback | False payment success or duplicated balance | Provider verification, amount/reference/currency checks, idempotency, and transactional reconciliation |
| Client-side price tampering | Incorrect order value or financial loss | Backend-only authoritative price calculation and validation; snapshot accepted commercial terms |
| Malicious or misleading upload | Malware exposure or unsafe file handling | Size/count limits, signature/content validation, private storage, safe names, and scanning/quarantine when configured |
| Public or permanent artwork URL | Customer file disclosure | Private storage, authorization before download, and short-lived signed access |
| SQL injection or unsafe query construction | Data exposure or modification | Prisma parameterized access, reviewed parameterized raw SQL only when needed, and input validation |
| Mass assignment | Privilege or business-state manipulation | Endpoint-specific allowlists and explicit DTO-to-domain mapping |
| Brute-force or automated abuse | Account compromise or service exhaustion | Rate limits, monitoring, and provider/client abuse controls |
| Secret committed to source control | Database, provider, or token compromise | Environment-specific secret management, repository scanning, restricted access, and rotation |
| Sensitive data in logs/errors | Privacy breach and credential exposure | Redaction, structured logging, safe error responses, and access/retention controls |
| Invalid state transition | Corrupt quotation/order/payment/production history | State-machine validation, database transactions, concurrency controls, and audit history |
| Data loss or storage/database inconsistency | Loss of business records or broken file references | Documented backup/recovery process, coordinated object/database deletion, and recovery testing |
| Overly permissive CORS or CSRF weakness | Unwanted browser-based requests | Explicit origin allowlist; CSRF protections when cookie-based authentication is selected |

## 10. Open Security Decisions

The following decisions must be resolved before the affected feature is considered production-ready.

| ID | Decision | Current position | Required resolution |
|---|---|---|---|
| SEC-D-01 | Authentication session strategy | Session/token approach mentioned; exact mechanism not selected | Select cookie or token strategy for web and secure storage approach for Android; define expiry, refresh, rotation, and revocation |
| SEC-D-02 | Admin MFA | Mandatory MFA is proposed in Charter/SRS | Approve requirement, select method/provider, and define recovery procedure |
| SEC-D-03 | Admin onboarding | Controlled Admin creation is required in principle | Define who can create/grant Admin access and how the first Admin is established |
| SEC-D-04 | Customer email verification | Not confirmed | Decide whether verification is mandatory and define behaviour before/after verification |
| SEC-D-05 | Password reset | Recommended in SRS as Should | Decide MVP inclusion, delivery provider, token expiry, and retry controls |
| SEC-D-06 | Account suspension and recovery | Suspension/reactivation is proposed | Approve scope, authorised actors, customer messaging, and existing-session revocation behaviour |
| SEC-D-07 | Password hash implementation | Secure modern hashing required | Select library, algorithm, parameters, and migration approach |
| SEC-D-08 | File limits and scanning | Formats proposed; limits and scanning provider TBD | Approve formats, size/count limits, storage provider, scan/quarantine policy, and retention |
| SEC-D-09 | File access duration | Short-lived access mechanism required | Select signed-link or controlled-download approach and expiry duration |
| SEC-D-10 | CORS and CSRF | Must match deployment and session design | Confirm production origins, cookie usage, credential mode, and CSRF controls |
| SEC-D-11 | Rate-limit thresholds | Controls required; numeric thresholds TBD | Define endpoint-specific thresholds, account/IP strategy, and legitimate retry handling |
| SEC-D-12 | Audit/log retention | Auditing required; retention TBD | Approve event fields, access, retention period, alerting, and incident response |
| SEC-D-13 | Data retention and account deletion | Historical records must be preserved; detailed policy TBD | Approve retention, anonymisation, deletion, and legal/business requirements |
| SEC-D-14 | Payment provider security | Card and Koko planned; providers not finalised | Verify provider APIs, webhook signatures, transaction verification, supported payment flows, and credential storage |
| SEC-D-15 | Backup and recovery | Required before production launch | Define backup protection, access, recovery tests, and RPO/RTO targets |
| SEC-D-16 | Encryption at rest | Provider/infrastructure configuration not defined | Confirm database, backup, object-storage, and secret encryption controls with selected hosting providers |

## 11. Security Verification and Test Guidance

Security verification must be included in unit, integration, API, file-security, and end-to-end testing. At minimum, test the following cases:

| Test ID | Security test | Expected result | Related requirements |
|---|---|---|---|
| SEC-TC-001 | Register with `role: ADMIN` or `is_active: true` in the request | Backend does not grant Admin privileges or allow protected-field assignment | FR-AUTH-009, NFR-SEC-003 |
| SEC-TC-002 | Register or log in with malformed/invalid input | Backend rejects the request with safe validation errors | FR-AUTH-002, NFR-SEC-006 |
| SEC-TC-003 | Attempt login using an invalid or expired Google identity token | Backend rejects authentication | FR-AUTH-004, NFR-SEC-002 |
| SEC-TC-004 | Use a suspended account to access a protected operation | Backend denies the operation and applies the approved session-revocation policy | FR-AUTH-011, NFR-SEC-002 |
| SEC-TC-005 | Customer A requests Customer B's quotation, order, payment, or file by changing an identifier | Access is denied without disclosing private resource details | FR-ORDER-008, FR-STATUS-007, NFR-SEC-003, NFR-SEC-004 |
| SEC-TC-006 | Customer attempts to access an Admin API | Backend denies the operation | FR-ADMIN-001, NFR-SEC-003 |
| SEC-TC-007 | Customer attempts to change price, order approval, payment status, or production status by adding request fields | Backend ignores/rejects protected fields and applies only the permitted action | FR-PRICE-007, FR-ORDER-006, FR-PAY-006, FR-STATUS-004, NFR-SEC-006 |
| SEC-TC-008 | Upload disallowed, oversized, MIME-mismatched, or content-mismatched file | Backend rejects or quarantines the file according to policy | FR-FILE-002 to FR-FILE-005, NFR-SEC-007 |
| SEC-TC-009 | Attempt to download a private file without ownership or Admin permission | Backend denies access and does not expose a permanent public URL | FR-FILE-005, NFR-SEC-004, NFR-SEC-007 |
| SEC-TC-010 | Send an invalid payment webhook or a duplicate valid provider event | Invalid event is rejected; duplicate event is processed idempotently | FR-PAY-006, FR-PAY-009, NFR-SEC-008 |
| SEC-TC-011 | Trigger authentication and upload rate limits | Backend applies configured limits and returns a safe 429 response | NFR-SEC-011 |
| SEC-TC-012 | Cause an unexpected API/database error | Client receives a safe error; sensitive details are not exposed in response or logs | NFR-OBS-001 |
| SEC-TC-013 | Inspect repository, client bundle, logs, and error output for credentials | No production secrets, passwords, tokens, or payment credentials are exposed | NFR-SEC-009, NFR-OBS-001 |
| SEC-TC-014 | Attempt an invalid order, payment, or production state transition | Backend rejects the transition without partial or inconsistent data changes | FR-STATUS-005, NFR-REL-002 |

The test plan should also include dependency and configuration review, authorization tests for every protected endpoint, provider sandbox tests, and backup/recovery exercises before production launch.

## 12. Security Requirement Traceability

| Security control | Primary SRS requirements | Related documents / design areas |
|---|---|---|
| Password storage and authentication | NFR-SEC-001, NFR-SEC-002, FR-AUTH-002 to FR-AUTH-005 | 02-SRS Authentication; 03-User Roles; 08-API Authentication |
| Server-side authorization and ownership | NFR-SEC-003, NFR-SEC-004, FR-ADMIN-001, FR-ORDER-008 | 03-User Roles; 05-Architecture Security; 08-API Access Control |
| Admin MFA and audit | NFR-SEC-005, FR-AUTH-010, FR-ADMIN-013 | 01-Charter Decision PD-12; 03-User Roles; 02-SRS Open Decisions |
| Request and upload validation | NFR-SEC-006, FR-FILE-003, FR-FILE-004 | 04-Workflows File Upload; 08-API Validation |
| Private file access | NFR-SEC-007, FR-FILE-005, FR-FILE-006 | 06-Database ArtworkFile; 08-API Uploads |
| Payment verification and idempotency | NFR-SEC-008, FR-PAY-006, FR-PAY-007, FR-PAY-009 | 04-Workflows Payment; 08-API Payments |
| Secret protection | NFR-SEC-009 | 05-Architecture Security; 08-API Security |
| HTTPS/TLS | NFR-SEC-010 | 05-Architecture Communication; 08-API Security |
| Rate limiting | NFR-SEC-011 | 05-Architecture Middleware; 08-API Security |
| Reliability and transactional integrity | NFR-REL-001, NFR-REL-002 | 04-Workflows; 05-Architecture Reliability; 06-Database Transactions |
| Logging and monitoring | NFR-OBS-001, FR-ADMIN-013 | 02-SRS Observability and Audit; 05-Architecture |
| Backup and recovery | NFR-REL-003 | 01-Charter Constraints; 02-SRS Reliability |

## 13. Implementation Checklist

Before production launch, verify that:

- [ ] Customer registration cannot create or grant Admin access.
- [ ] Password hashing and account recovery policies are implemented and tested.
- [ ] The selected session/token strategy has expiry, secure storage, refresh, and revocation behaviour.
- [ ] Admin onboarding, MFA, and recovery are approved and implemented.
- [ ] Every protected endpoint has authentication, role/permission, and object-ownership checks as applicable.
- [ ] Request schemas reject unexpected and protected fields.
- [ ] All production API traffic uses HTTPS/TLS.
- [ ] CORS, CSRF (if applicable), and rate-limit configuration are reviewed.
- [ ] Secrets are not committed or included in client bundles/logs.
- [ ] Uploaded files are validated and stored privately.
- [ ] Private file downloads require authorization and use controlled temporary access.
- [ ] Payment webhooks are verified and idempotent.
- [ ] Sensitive operations create audit records.
- [ ] Error responses and application logs are checked for sensitive data leakage.
- [ ] Database backups and recovery procedures have been tested.
- [ ] Security test cases in Section 11 have been run and recorded.

## 14. Approval and Change Control

Security decisions that affect authentication, Admin privileges, customer privacy, file access, payments, or data retention require approval by the business owner and project owner as appropriate.

| Role | Name | Approval date | Status |
|---|---|---|---|
| Business owner | TBD | TBD | Pending |
| Project owner | TBD | TBD | Pending |
| Technical reviewer | TBD | TBD | Pending |

Changes to the security model must be reflected in the SRS, User Roles and Permissions, Workflows, Architecture, Database Design, API Design, and Requirement Traceability Matrix where applicable.

---

**Revision 0.1:** Created the initial security design from the CraftFlow SRS, role model, workflows, architecture, database design, and API design. Security choices that remain undecided are recorded as open decisions rather than treated as approved implementation details.
