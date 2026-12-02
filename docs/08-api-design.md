# CraftFlow - API Design

## 1. Introduction

This document defines the REST API design for CraftFlow, a custom product ordering and service management platform.

The API provides communication between the React web application, React Native mobile application and backend services.

The API supports:

- Customer authentication and account management.
- Product and category browsing.
- Product options and customization.
- Quotation requests and quotation management.
- Order management and production tracking.
- Payment processing.
- Artwork and reference file uploads.
- Administrator operations.

Both web and mobile applications use the same backend API.

## 2. Final Architecture

CraftFlow follows a modular monolithic architecture for its initial release.

### 2.1 Technology Stack

| Component | Technology |
|---|---|
| Web application | React + TypeScript |
| Mobile application | React Native + Expo + TypeScript |
| Backend API | Node.js + Express + TypeScript |
| ORM | Prisma |
| Database | PostgreSQL |
| File storage | Object Storage |
| API architecture | REST API |

### 2.2 Architecture Responsibilities

- **Frontend applications:** Handle user interfaces and communicate with the backend API.
- **Backend API:** Handles authentication, authorization, validation and business logic.
- **Business logic modules:** Enforce pricing, quotation, order and payment rules.
- **Prisma ORM:** Handles database operations.
- **PostgreSQL:** Stores business records and application data.
- **Object storage:** Stores uploaded artwork and reference files.

The web and mobile applications share the same backend services.

Pricing calculations and business rules must be enforced by the backend rather than trusted to frontend applications.

Microservices are not included in the initial release.

## 3. API Design Principles

CraftFlow follows these API design principles:

1. Use REST architectural conventions.
2. Use JSON for request and response bodies.
3. Use appropriate HTTP methods and status codes.
4. Use plural nouns for resource names.
5. Keep endpoint naming consistent.
6. Validate all incoming requests on the backend.
7. Enforce authorization and resource ownership on the backend.
8. Never trust prices or customer identities supplied by the frontend.
9. Return consistent success and error responses.
10. Keep the API reusable by both web and mobile applications.

## 4. API Base URL and Versioning

All API endpoints use the following base path:

`/api/v1`

Example:

`GET /api/v1/products`

API versioning allows future API changes without immediately breaking existing clients.

## 5. Authentication

CraftFlow supports:

- Customer registration.
- Email and password login.
- Google authentication.
- Session/token refresh.
- Logout.

Authentication endpoints:

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | `/api/v1/auth/register` | Register customer | Public |
| POST | `/api/v1/auth/login` | Customer login | Public |
| POST | `/api/v1/auth/google` | Google authentication | Public |
| POST | `/api/v1/auth/refresh` | Refresh authentication session | Session-dependent |
| POST | `/api/v1/auth/logout` | End authenticated session | Authenticated |

The backend identifies the authenticated customer using the validated authentication session or token.

Customer identity must never be accepted as authoritative from a request body.

## 6. HTTP Methods

| Method | Purpose |
|---|---|
| GET | Retrieve resources |
| POST | Create resources or execute specific business actions |
| PATCH | Partially update existing resources |
| DELETE | Delete or remove permitted resources |

## 7. HTTP Status Codes

| Status | Meaning | Usage |
|---|---|---|
| 200 | OK | Successful retrieval or update |
| 201 | Created | Successfully created resource |
| 204 | No Content | Successful deletion without response body |
| 400 | Bad Request | Invalid request data |
| 401 | Unauthorized | Authentication required or invalid |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource does not exist or is inaccessible |
| 409 | Conflict | Invalid resource state or conflicting operation |
| 413 | Payload Too Large | Uploaded file exceeds permitted size |
| 415 | Unsupported Media Type | Unsupported file format |
| 422 | Unprocessable Entity | Valid request structure but invalid business data |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Unexpected server error |

## 8. API Response Format

All successful API responses should follow a consistent JSON structure.

### 8.1 Success Response

Example:

```json
{
  "success": true,
  "message": "Products retrieved successfully",
  "data": [
    {
      "id": "product-001",
      "name": "Business Cards",
      "description": "Custom printed business cards",
      "basePrice": 1500,
      "categoryId": "category-001"
    }
  ]
}
```

### 8.2 Paginated Response

```json
{
  "success": true,
  "message": "Products retrieved successfully",
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalItems": 45,
    "totalPages": 5
  }
}
```

## 9. Error Response Format

All API errors should follow a consistent JSON structure.

Example:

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

For errors without field-specific validation details:

```json
{
  "success": false,
  "message": "You are not authorized to perform this action"
}
```

The backend must avoid exposing passwords, authentication tokens, internal database details or sensitive server information in error responses.

## 10. API Endpoints

### 10.1 Authentication

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | `/api/v1/auth/register` | Register customer | Public |
| POST | `/api/v1/auth/login` | Customer login | Public |
| POST | `/api/v1/auth/google` | Google authentication | Public |
| POST | `/api/v1/auth/refresh` | Refresh session/token | Session-dependent |
| POST | `/api/v1/auth/logout` | End authenticated session | Authenticated |

Main database entity: `User`

### 10.2 Categories

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | `/api/v1/categories` | List categories | Public |
| GET | `/api/v1/categories/:id` | View category details | Public |
| GET | `/api/v1/categories/:id/products` | View products in category | Public |
| POST | `/api/v1/admin/categories` | Create category | Admin |
| PATCH | `/api/v1/admin/categories/:id` | Update category | Admin |
| DELETE | `/api/v1/admin/categories/:id` | Delete permitted category | Admin |

Main database entity: `Category`

Related entity: `Product`

### 10.3 Products

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | `/api/v1/products` | List active products | Public |
| GET | `/api/v1/products/:id` | View product details | Public |
| POST | `/api/v1/admin/products` | Create product | Admin |
| PATCH | `/api/v1/admin/products/:id` | Update product | Admin |
| PATCH | `/api/v1/admin/products/:id/status` | Activate/deactivate product | Admin |

Main database entities:

- `Product`
- `Category`

Product listing supports pagination, searching, category filtering and other applicable product filters.

### 10.4 Product Options

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | `/api/v1/products/:id/options` | Retrieve available product options | Public |
| POST | `/api/v1/admin/options` | Create reusable option | Admin |
| PATCH | `/api/v1/admin/options/:id` | Update reusable option | Admin |
| POST | `/api/v1/admin/products/:id/options` | Assign option to product | Admin |
| POST | `/api/v1/admin/options/:id/values` | Create selectable option value | Admin |

Main database entities:

- `ProductOption`
- `Option`

The backend must validate selected options against the options available for the relevant product.

### 10.5 Quotations

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | `/api/v1/quotations` | Submit quotation request | Customer |
| GET | `/api/v1/quotations` | List customer's quotations | Customer |
| GET | `/api/v1/quotations/:id` | View own quotation | Owner/Admin |
| GET | `/api/v1/admin/quotations` | List all quotation requests | Admin |
| GET | `/api/v1/admin/quotations/:id` | Review quotation details | Admin |
| PATCH | `/api/v1/admin/quotations/:id/review` | Move quotation into review | Admin |
| POST | `/api/v1/admin/quotations/:id/issue` | Issue official quotation | Admin |
| POST | `/api/v1/quotations/:id/accept` | Accept official quotation | Owner |
| POST | `/api/v1/quotations/:id/reject` | Reject official quotation | Owner |

Main database entities:

- `Quotation`
- `QuotationItem`

Related entities:

- `User`
- `Product`
- `ProductOption`
- `Option`
- `ArtworkFile`

#### Quotation submission rules

A quotation request may contain multiple quotation items.

Each item must contain its relevant product and customization details.

Example request:

```json
{
  "items": [
    {
      "productId": "product-001",
      "quantity": 500,
      "selectedOptions": [
        {
          "optionId": "option-001",
          "value": "Glossy"
        }
      ]
    },
    {
      "productId": "product-002",
      "quantity": 100,
      "selectedOptions": []
    }
  ],
  "artworkFileIds": [
    "artwork-001"
  ],
  "notes": "Please provide a quotation for these items"
}
```

The backend derives the customer identity from the authenticated session.

#### Quotation business rules

1. A quotation can contain multiple quotation items.
2. The backend validates products, quantities and selected options.
3. The administrator reviews the submitted quotation.
4. The administrator issues an official quotation with the agreed pricing and applicable details.
5. The customer can accept or reject the official quotation.
6. Only an authorized quotation owner can accept or reject their quotation.
7. An accepted quotation creates an order and its corresponding order items.
8. The backend must prevent accepting or rejecting quotations in invalid states.

### 10.6 Orders

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | `/api/v1/orders` | List customer's orders | Customer |
| GET | `/api/v1/orders/:id` | View own order | Owner/Admin |
| GET | `/api/v1/admin/orders` | List all orders | Admin |
| PATCH | `/api/v1/admin/orders/:id/status` | Update production status | Admin |

Main database entities:

- `Order`
- `OrderItem`

Related entities:

- `User`
- `Quotation`
- `QuotationItem`
- `Payment`

#### Order business rules

1. Orders created from accepted quotations must preserve the agreed product specifications and prices.
2. Customers can view only their own orders.
3. Administrators can view and manage all orders.
4. Only authorized administrators can update production status.
5. The backend validates permitted status transitions.
6. Order history and relevant status changes should be preserved.

Production tracking is included in the initial release. Advanced delivery management is not included.

### 10.7 Payments

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | `/api/v1/orders/:id/payments` | Initiate order payment | Customer |
| GET | `/api/v1/orders/:id/payments` | View payment records | Owner/Admin |
| POST | `/api/v1/payments/webhook` | Receive payment-provider notification | Verified provider |

Main database entity: `Payment`

Related entities:

- `Order`
- `User`

#### Payment business rules

1. Payments are associated with an order.
2. Supported payment arrangements include full payment and advance payment.
3. Supported payment methods include card payments and Koko.
4. The backend calculates the payable amount using authoritative order and payment information.
5. The frontend must never determine the authoritative payment amount.
6. Payment confirmation must be verified by the backend.
7. Webhook requests must be authenticated or verified using the payment provider's supported verification mechanism.
8. Duplicate payment notifications must not result in duplicate payment records or incorrect payment balances.

Payment provider integration details will be finalized during implementation.

### 10.8 Artwork Uploads

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | `/api/v1/uploads` | Upload artwork/reference file | Authenticated |
| GET | `/api/v1/artwork/:id` | Retrieve artwork metadata | Owner/Admin |
| DELETE | `/api/v1/artwork/:id` | Delete permitted artwork | Owner/Admin |

Main database entity: `ArtworkFile`

Related entity: `User`

#### Artwork upload rules

1. Only authenticated users can upload artwork.
2. Uploaded files are stored in object storage.
3. PostgreSQL stores artwork metadata and storage references.
4. The backend validates file size, file type and ownership.
5. Customers can access only their own artwork.
6. Administrators can access artwork associated with business operations.
7. File deletion must respect existing quotation and order references.

The actual file contents must not be stored directly in PostgreSQL.

## 11. Access Control

CraftFlow uses role-based access control.

### 11.1 Customer Permissions

Customers can:

- Register and authenticate.
- Browse products and categories.
- View product options.
- Submit quotation requests.
- View their own quotations.
- Accept or reject their own official quotations.
- View their own orders.
- View their own payment records.
- Upload and manage permitted artwork files.

### 11.2 Administrator Permissions

Administrators can:

- Manage categories.
- Manage products.
- Manage product options.
- View and review quotation requests.
- Issue official quotations.
- View and manage orders.
- Update production statuses.
- Access relevant customer artwork and payment records.

Administrator permissions must be checked by the backend.

Hiding administrator functionality in the frontend is not an authorization mechanism.

## 12. API Security Considerations

### 12.1 Authentication Requirements

- Protect private endpoints using authentication middleware.
- Verify authentication tokens or sessions on the backend.
- Securely store passwords using an appropriate password hashing algorithm.
- Validate Google authentication credentials on the backend.
- Implement secure session or token refresh mechanisms.
- Invalidate the appropriate authentication session during logout.

### 12.2 Authorization and Ownership Checks

- Verify the authenticated user's role before administrator operations.
- Verify resource ownership before customer operations.
- Prevent customers from accessing other customers' quotations, orders, payments and artwork.
- Do not trust user IDs submitted by the frontend.
- Enforce authorization on every protected endpoint.

### 12.3 Request Validation

Validate all incoming request data, including:

- Required fields.
- Data types.
- String lengths.
- Email formats.
- Quantity values.
- Product availability.
- Selected product options.
- Resource identifiers.
- Payment amounts and payment states.
- File formats and file sizes.

### 12.4 API Security Requirements

- Use HTTPS in production.
- Prevent SQL injection through safe database access practices.
- Protect against cross-site scripting where applicable.
- Configure appropriate CORS policies.
- Protect authentication endpoints against brute-force attacks.
- Avoid exposing sensitive information in responses.
- Validate and verify payment webhooks.
- Protect file upload and download operations.

### 12.5 Rate Limiting

Apply appropriate rate limits to:

- Registration and login.
- Google authentication.
- Password-related authentication operations.
- File uploads.
- Other sensitive or resource-intensive endpoints.

## 13. Pagination and Filtering

List endpoints should support pagination where applicable.

Example:

`GET /api/v1/products?page=1&limit=10`

Product listing may support:

- Category filtering.
- Keyword searching.
- Active product filtering.
- Sorting.

Quotation and order listing may support:

- Pagination.
- Status filtering.
- Date filtering.
- Relevant administrative search filters.

The backend validates pagination and filtering parameters and applies reasonable limits.

## 14. API and Database Consistency

Every API endpoint must correspond to the relevant business workflow and database entities.

| User action | API endpoint | Main database entities |
|---|---|---|
| Register customer | `POST /api/v1/auth/register` | User |
| Browse products | `GET /api/v1/products` | Product, Category |
| View product options | `GET /api/v1/products/:id/options` | ProductOption, Option |
| Submit quotation | `POST /api/v1/quotations` | Quotation, QuotationItem |
| Review quotation | `GET /api/v1/admin/quotations/:id` | Quotation, QuotationItem |
| Issue official quotation | `POST /api/v1/admin/quotations/:id/issue` | Quotation, QuotationItem |
| Accept quotation | `POST /api/v1/quotations/:id/accept` | Quotation, Order, OrderItem |
| View orders | `GET /api/v1/orders` | Order, OrderItem |
| Update production status | `PATCH /api/v1/admin/orders/:id/status` | Order |
| Initiate payment | `POST /api/v1/orders/:id/payments` | Order, Payment |
| Upload artwork | `POST /api/v1/uploads` | ArtworkFile |

The API, database design, architecture and documented business workflows must remain consistent.

## 15. API Consistency Verification

The following checklist is used to verify whether the main CraftFlow features are properly connected across the project documentation.

| Verification item | Requirement |
|---|---|
| Requirement | Documented in SRS |
| Workflow | Documented in user workflows |
| Database | Required entities and relationships exist |
| API | Appropriate endpoint exists |
| Permissions | Access rules are defined |
| Validation | Request validation is specified |
| Success behaviour | Expected successful outcome is defined |
| Error behaviour | Expected failure behaviour is defined |

### Main Feature Verification

**Feature 1: Product browsing**

- SRS: Product browsing requirements.
- Workflow: Customer browses and searches products.
- Database: Product and Category.
- API: `GET /api/v1/products`.
- Permissions: Public.
- Success: Returns active products.
- Errors: Invalid filters or unexpected server errors.

**Feature 2: Quotation management**

- SRS: Customers can request quotations for customized products.
- Workflow: Customer submits a quotation, administrator reviews and issues it, and customer accepts or rejects it.
- Database: Quotation and QuotationItem.
- API: Quotation submission, review, issue, accept and reject endpoints.
- Permissions: Customer ownership and administrator authorization.
- Success: Quotation is created, reviewed, issued or processed according to its permitted state.
- Errors: Invalid products, missing information, unauthorized access or invalid quotation state.

**Feature 3: Order and production tracking**

- SRS: Customers can view orders and their production progress.
- Workflow: An accepted quotation creates an order, and an administrator updates production status.
- Database: Order and OrderItem.
- API: Order retrieval and administrator status update endpoints.
- Permissions: Order owner or administrator.
- Success: Returns order details or updates the permitted production status.
- Errors: Order not found, unauthorized access or invalid status transition.

## 16. File Upload Requirements

Artwork uploads must follow these requirements:

- Allow only supported file formats.
- Enforce maximum file size.
- Validate file content rather than relying only on file extensions.
- Generate safe storage filenames.
- Store files in object storage.
- Store file metadata in the ArtworkFile database entity.
- Restrict file access based on ownership and permissions.
- Prevent unauthorized file access.
- Avoid exposing private storage credentials or unrestricted storage paths.

## 17. Initial Release Scope

The initial CraftFlow API will focus on the essential customer and administrator workflows.

Included:

- Authentication and account management.
- Category and product management.
- Product customization options.
- Quotation submission and management.
- Order creation and management.
- Production status tracking.
- Payment initiation and verification.
- Artwork uploads.

Advanced features and integrations can be introduced in future versions without changing the initial modular monolithic architecture unnecessarily.

---

**Document status:** Initial API design aligned with the agreed CraftFlow architecture, database design and business workflows.

**API version:** v1