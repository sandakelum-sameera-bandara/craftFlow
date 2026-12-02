# CraftFlow - System Architecture

## 1. Introduction

### 1.1 Purpose

This document describes the overall system architecture of CraftFlow, a custom product ordering and service management platform.

It defines the major system components, technologies, architectural style, backend structure, communication mechanisms, security responsibilities, and interactions between different parts of the system.

The purpose of this document is to provide a technical foundation for designing, developing, testing, deploying, and maintaining CraftFlow.

### 1.2 System Overview

CraftFlow provides a centralized platform for customers to browse products, customize product specifications, upload artwork or reference files, request quotations, place orders, make payments, and track production progress.

The system also provides an administrative interface for managing customers, product categories, products, product options, pricing, quotations, orders, payments, and production progress.

CraftFlow consists of three primary application components:

1. Web Application – Provides the customer storefront and administrator dashboard.
2. Mobile Application – Provides Android-based customer functionality.
3. Backend API – Handles business logic, authentication, authorization, data processing, and communication with the database and external services.

Both the web and mobile applications communicate with the same backend REST API.

### 1.3 Architectural Scope

The initial architecture covers:

- Customer authentication and account management.
- Product catalog and category management.
- Product customization and dynamic pricing.
- Quotation management.
- Order management.
- Artwork and reference file uploads.
- Payment management.
- Production progress tracking.
- Administrative operations.

The initial release focuses on a modular monolithic backend rather than independently deployed microservices.

---

## 2. Architecture Goals

The architecture is designed to achieve the following goals.

### 2.1 Maintainability

Organize the backend into separate business modules with clearly defined responsibilities.

Changes to one module should have minimal impact on unrelated modules.

### 2.2 Scalability

Support future growth in customers, products, quotations, orders, and transactions.

The architecture should allow individual components to be optimized or extracted into separate services if future requirements justify doing so.

### 2.3 Reusability

Allow the web and mobile applications to reuse the same backend business logic and API endpoints.

Avoid duplicating important business rules across frontend applications.

### 2.4 Security

Protect customer information, authentication credentials, uploaded files, payment information, and administrative operations.

Enforce authentication, authorization, input validation, and resource ownership checks on the backend.

### 2.5 Reliability and Data Integrity

Maintain consistent relationships between quotations, orders, payments, and uploaded files.

Important business operations must prevent invalid state transitions and duplicate processing.

For example, accepting a quotation must create only one associated order.

### 2.6 Extensibility

Allow future integration of additional payment providers, authentication providers, notification services, and business capabilities without requiring a complete architectural redesign.

### 2.7 Development Simplicity

Use technologies and architectural patterns suitable for an initial development team while maintaining professional software engineering practices.

---

## 3. Technology Stack

### 3.1 Web Application

**Technologies:**
- React
- TypeScript

**Responsibilities:**
- Customer storefront.
- User registration and login.
- Product browsing and searching.
- Product customization.
- Quotation requests.
- Order management.
- Payment initiation.
- Order and production tracking.
- Administrator dashboard.

React provides a component-based user interface, while TypeScript improves type safety and maintainability.

### 3.2 Mobile Application

**Technologies:**
- React Native
- Expo
- TypeScript

**Target Platform:** Android (initial release).

**Responsibilities:**
- Customer registration and login.
- Product browsing.
- Product customization.
- Artwork and reference file uploads.
- Quotation requests.
- Order management.
- Payment initiation.
- Production progress tracking.
- Customer profile management.

The mobile application communicates with the same REST API used by the web application.

### 3.3 Backend

**Technologies:**
- Node.js
- Express.js
- TypeScript

**Responsibilities:**
- Exposing REST API endpoints.
- Authentication and authorization.
- Request validation.
- Business logic execution.
- Product pricing calculations.
- Quotation processing.
- Order processing.
- Payment processing coordination.
- File upload authorization.
- Database operations.
- Error handling.

The backend acts as the central application layer and is responsible for enforcing business rules.

### 3.4 Database

**Technologies:**
- PostgreSQL
- Prisma ORM

**Responsibilities:**
- Storing customer and administrator information.
- Storing product categories and product information.
- Managing product customization options.
- Storing quotation and quotation item information.
- Managing orders and order items.
- Recording payment information.
- Maintaining relationships between application entities.

PostgreSQL provides relational data storage, while Prisma provides database access, schema management, migrations, and type-safe queries.

### 3.5 File Storage

**Technology:** Object Storage

Object storage is used for files that should not be stored directly inside PostgreSQL.

Examples include:

- Customer-uploaded artwork.
- Product reference images.
- Design files.
- Other documents associated with quotations and orders.

The database stores file metadata and storage references rather than the actual file contents.

Uploaded files must be stored privately and accessed through controlled backend authorization and temporary access mechanisms.

### 3.6 External Integrations

The architecture supports integration with external services.

Initial planned integrations include:

- Google authentication.
- Card payment provider.
- Koko payment provider.
- Object storage provider.

The specific providers and integration configurations should be finalized during implementation.

---

## 4. Architecture Style

### 4.1 Modular Monolith

CraftFlow follows a **Modular Monolithic Architecture**.

In this architecture, the backend is developed and deployed as one application, but its internal structure is divided into independent business modules.

Each module is responsible for a specific business capability.

For example:

- Authentication Module
- User Module
- Catalog Module
- Pricing Module
- Quotation Module
- Order Module
- Payment Module
- Upload Module

Modules communicate through defined internal interfaces and services rather than directly depending on each other's internal implementation.

### 4.2 Why Modular Monolith Is Appropriate

A modular monolith is appropriate for the initial CraftFlow development stage for several reasons.

**1. Simpler Development**

The backend can be developed and maintained as one application without managing multiple independently deployed services.

**2. Easier Deployment**

The initial system requires only one backend application deployment instead of deploying and coordinating multiple microservices.

**3. Easier Debugging**

Developers can investigate requests, business logic, and database operations within one application.

**4. Lower Infrastructure Complexity**

A modular monolith reduces infrastructure, networking, deployment, and monitoring complexity.

**5. Clear Separation of Responsibilities**

Although the application is deployed as one unit, separate modules maintain business boundaries and improve code organization.

**6. Future Extensibility**

If a particular business capability becomes complex or requires independent scaling, it can potentially be extracted into a separate service in the future.

### 4.3 Architectural Characteristics

- One backend application.
- One shared REST API.
- Internally separated business modules.
- Shared PostgreSQL database.
- Centralized authentication and authorization.
- Shared business logic for web and mobile clients.
- Controlled communication between modules.

Microservices are not required for the initial MVP.

---

## 5. System Components

CraftFlow consists of the following major components.

### 5.1 Web Application

The web application provides two primary interfaces.

**Customer Storefront**

Customers can:

- Register and log in.
- Browse product categories.
- Search and filter products.
- Customize products.
- Upload artwork and reference files.
- Request quotations.
- Place orders.
- Make payments.
- Track order and production progress.
- Manage their profiles.

**Administrator Dashboard**

Administrators can:

- Manage customers.
- Manage product categories.
- Manage products.
- Configure product options.
- Manage pricing information.
- Review and process quotations.
- Approve or reject orders.
- Manage payment records.
- Update production progress.
- View relevant business information and analytics.

The backend must independently enforce administrator permissions. Hiding administrative interface elements is not an authorization mechanism.

### 5.2 Mobile Application

The mobile application provides customer-facing functionality through Android devices.

It shares the backend business logic and data with the web application.

The initial mobile application does not introduce a separate backend or database.

### 5.3 Backend API

The backend API is the central communication and business logic component.

It receives requests from web and mobile clients, validates requests, executes business rules, interacts with the database, and returns appropriate responses.

The backend is responsible for ensuring that clients cannot bypass business rules by modifying frontend requests.

### 5.4 Authentication Module

Responsible for:

- Customer registration.
- Login and logout.
- Credential verification.
- Google authentication integration.
- Authentication token or session management.
- Retrieving the authenticated user's identity.

### 5.5 User Module

Responsible for:

- Customer profile management.
- User information retrieval.
- Account management.
- User-related administrative operations.

### 5.6 Catalog Module

Responsible for:

- Product categories.
- Product information.
- Product availability.
- Product search and filtering.
- Product options and customization configurations.

### 5.7 Pricing Module

Responsible for:

- Calculating product prices.
- Evaluating selected customization options.
- Validating pricing rules.
- Providing pricing information to quotation and order workflows.

All authoritative pricing calculations must take place on the backend.

The frontend may display estimated prices, but the backend must independently validate the final amount.

### 5.8 Quotation Module

Responsible for:

- Creating quotation requests.
- Managing quotation items.
- Associating artwork files with quotations.
- Reviewing quotation requests.
- Sending quotation details to customers.
- Accepting or rejecting quotations.
- Maintaining quotation status and history.

Products that require quotation-based pricing must follow this workflow rather than being processed as ordinary fixed-price purchases.

### 5.9 Order Module

Responsible for:

- Creating orders.
- Managing order items.
- Associating accepted quotations with orders.
- Maintaining order information.
- Managing order status.
- Tracking production progress.
- Maintaining order history.

When a customer accepts a quotation, the system creates the associated order.

The relationship between a quotation and its resulting order must prevent duplicate order creation.

### 5.10 Payment Module

Responsible for:

- Managing payment records.
- Supporting full and advance payments.
- Coordinating payment requests with external providers.
- Recording payment results.
- Processing payment notifications.
- Maintaining payment history.

The system should support the planned card and Koko payment methods through separate provider integration components.

Payment status and order status must be managed independently.

For example, a payment failure must not automatically change the order's business status.

Payment processing must support idempotency to prevent duplicate payment records or repeated processing of the same provider transaction.

### 5.11 Upload Module

Responsible for:

- Handling artwork and reference file uploads.
- Validating file types and file sizes.
- Associating files with relevant quotations or orders.
- Managing file metadata.
- Controlling access to private files.
- Providing authorized file access.

The module communicates with object storage for actual file storage.

### 5.12 Database and Storage Component

PostgreSQL stores structured application information.

Prisma provides the application's database access layer.

Object storage stores uploaded binary files.

These two storage mechanisms have separate responsibilities.

---

## 6. Layered Backend Architecture

The backend follows a layered architecture to separate HTTP handling, request processing, business logic, and database operations.

### 6.1 Routes Layer

**Responsibility:**

Defines API endpoints and connects incoming requests to the appropriate middleware and controllers.

Examples:

- `/api/v1/auth`
- `/api/v1/users`
- `/api/v1/categories`
- `/api/v1/products`
- `/api/v1/quotations`
- `/api/v1/orders`
- `/api/v1/payments`
- `/api/v1/uploads`

Routes should remain focused on endpoint definitions and request handling configuration.

### 6.2 Middleware Layer

**Responsibility:**

Processes requests before they reach controllers.

Examples:

- Authentication middleware.
- Authorization middleware.
- Request validation middleware.
- Error-handling middleware.
- File upload middleware.
- Rate-limiting middleware.

Authentication middleware identifies the requesting user.

Authorization middleware checks whether the authenticated user has permission to perform the requested operation.

Ownership checks must also ensure that customers can access only their own protected resources unless an authorized administrative operation applies.

### 6.3 Controllers Layer

**Responsibility:**

Handles HTTP requests and responses.

Controllers should:

- Receive validated request data.
- Obtain authenticated user information from the authentication context.
- Call the appropriate service.
- Return appropriate HTTP status codes.
- Format API responses.

Controllers should not contain complex business logic or direct database operations.

### 6.4 Services Layer

**Responsibility:**

Contains application business logic and coordinates business operations.

Examples:

- Authentication service.
- Product service.
- Pricing service.
- Quotation service.
- Order service.
- Payment service.
- Upload service.

Services enforce business rules, coordinate interactions between modules, and manage important business transactions.

For example, the quotation acceptance service must verify that the quotation is eligible for acceptance and atomically create its associated order.

### 6.5 Data Access Layer

**Responsibility:**

Handles communication between application services and the PostgreSQL database.

Prisma ORM is used for:

- Creating records.
- Retrieving records.
- Updating records.
- Deleting records where permitted.
- Managing relationships.
- Executing database transactions.

The data access layer separates database operations from business logic.

### 6.6 Backend Request Flow

The general request flow is:

1. A client sends an HTTP request.
2. The route identifies the appropriate endpoint.
3. Middleware performs authentication, authorization, and request validation.
4. The controller receives the validated request.
5. The controller calls the appropriate service.
6. The service executes business logic.
7. The data access layer communicates with PostgreSQL through Prisma when database operations are required.
8. The service returns the result.
9. The controller sends the HTTP response to the client.

The object storage integration is accessed through the appropriate application service rather than being treated as part of the relational database layer.

---

## 7. System Communication

### 7.1 Client-to-Backend Communication

Both the web and mobile applications communicate with the backend through a shared REST API.

**Communication protocol:** HTTPS

**Data format:** JSON

**API base path:** `/api/v1`

The web and mobile clients use the same business endpoints wherever their functionality overlaps.

This prevents duplicated business logic and ensures consistent application behavior.

### 7.2 Example Communication Flow

**Customer Product Browsing**

1. Customer opens the web or mobile application.
2. The client sends a request to the product API.
3. The backend retrieves product information from PostgreSQL using Prisma.
4. The backend returns product information as JSON.
5. The client displays the products.

**Quotation Request**

1. Customer selects a product.
2. Customer configures product options.
3. Customer uploads artwork or reference files.
4. Customer submits a quotation request.
5. The backend validates the customer, product, selected options, and uploaded file references.
6. The quotation service creates the quotation and quotation items.
7. PostgreSQL stores the quotation information.
8. The backend returns the quotation details and current status.

**Quotation Acceptance**

1. Customer accepts a quotation.
2. The backend verifies the quotation's current status and ownership.
3. The quotation service initiates an atomic database transaction.
4. The system creates the associated order.
5. The quotation is marked as accepted.
6. The transaction commits.
7. The backend returns the resulting order information.

The database must enforce the one-to-one quotation-to-order relationship to prevent duplicate order creation.

### 7.3 Database Communication

The backend communicates with PostgreSQL through Prisma ORM.

Neither the web application nor the mobile application connects directly to PostgreSQL.

All database access must go through the backend.

### 7.4 File Storage Communication

The backend coordinates file uploads and access through the Upload Module.

Files are stored in private object storage.

The database maintains the associated metadata and storage references.

Customers must be authorized before accessing files associated with their quotations or orders.

### 7.5 External Payment Communication

The Payment Module coordinates payment operations with external payment providers.

The general process is:

1. The customer initiates a payment.
2. The backend validates the order and payment amount.
3. The backend creates or initiates a payment operation with the selected provider.
4. The provider processes the payment.
5. The backend receives the payment result or a provider notification.
6. The backend verifies the provider response.
7. The payment record is updated.
8. The client receives the relevant payment status.

The backend must not trust frontend payment success messages as proof of payment.

---

## 8. Security Architecture

Security is enforced primarily at the backend level.

### 8.1 Authentication

Authentication identifies the user accessing CraftFlow.

The system supports:

- Customer registration.
- Customer login.
- Credential verification.
- Google authentication.
- Secure authentication state management.
- Logout and session invalidation.

Authentication credentials and secrets must never be exposed to frontend applications.

Passwords must be stored using an appropriate secure password-hashing algorithm rather than plain text.

Authentication tokens or sessions must be securely managed and transmitted over HTTPS.

### 8.2 Authorization

Authorization determines whether an authenticated user is permitted to perform a particular operation.

The initial user roles are:

- CUSTOMER
- ADMIN

Detailed administrative permission levels remain subject to future requirements.

### 8.3 Role-Based Access Control

The backend must enforce role-based access control.

Examples:

**CUSTOMER**
- Browse available products.
- Manage their own profile.
- Submit quotation requests.
- Access their own quotations.
- Accept or reject eligible quotations.
- Access their own orders.
- View their payment records.
- Access their authorized uploaded files.

**ADMIN**
- Manage product categories.
- Manage products and customization options.
- Manage pricing information.
- Review and process quotations.
- Manage orders.
- Manage payment records.
- Update production progress.
- Access permitted administrative information.

The backend must verify authorization for every protected operation.

### 8.4 Resource Ownership

Customers must only access resources associated with their own accounts.

For example:

- Customers cannot view another customer's quotation.
- Customers cannot modify another customer's order.
- Customers cannot access another customer's private artwork files.

The backend must obtain the customer identity from the authenticated request context rather than trusting a user ID supplied by the frontend.

### 8.5 Input Validation

All incoming requests must be validated on the backend.

Validation should cover:

- Required fields.
- Data types.
- Field lengths.
- Valid identifiers.
- Product option selections.
- File types and file sizes.
- Payment amounts.
- Valid business status transitions.

Frontend validation improves user experience but does not replace backend validation.

### 8.6 File Security

Uploaded files must be protected against unauthorized access.

Security measures include:

- File type validation.
- File size restrictions.
- Private object storage.
- Controlled file access.
- Temporary signed URLs where appropriate.
- Safe file naming and storage references.

### 8.7 Payment Security

Payment processing must follow the selected provider's security requirements.

Important controls include:

- Server-side payment amount verification.
- Provider notification verification.
- Idempotent payment processing.
- Secure handling of payment credentials and secrets.
- Avoiding storage of sensitive card information unless explicitly required and handled through an appropriately compliant payment integration.

### 8.8 API Security

The backend should implement:

- HTTPS communication.
- Authentication and authorization middleware.
- Request validation.
- Rate limiting.
- Secure environment variable management.
- Appropriate CORS configuration.
- Centralized error handling.
- Security-conscious logging.

Sensitive information must not appear in application logs.

---

## 9. Architecture Diagram

### 9.1 High-Level System Architecture

```mermaid
flowchart TB
    subgraph CLIENTS["Client Applications"]
        WEB["Web Application<br/>React + TypeScript<br/>Customer Storefront<br/>Admin Dashboard"]
        MOBILE["Android Application<br/>React Native + Expo<br/>TypeScript"]
    end

    subgraph BACKEND["Backend Application - Modular Monolith"]
        API["REST API<br/>Express + Node.js + TypeScript"]

        subgraph LAYERS["Backend Layers"]
            ROUTES["Routes"]
            MIDDLEWARE["Middleware<br/>Authentication / Authorization<br/>Validation"]
            CONTROLLERS["Controllers"]
            SERVICES["Services / Business Logic"]
            DATA["Data Access Layer<br/>Prisma ORM"]
        end

        subgraph MODULES["Business Modules"]
            AUTH["Authentication"]
            USERS["Users"]
            CATALOG["Catalog"]
            PRICING["Pricing"]
            QUOTATIONS["Quotations"]
            ORDERS["Orders"]
            PAYMENTS["Payments"]
            UPLOADS["Uploads"]
        end
    end

    subgraph STORAGE["Data and File Storage"]
        DB[("PostgreSQL Database")]
        OBJECT["Private Object Storage"]
    end

    subgraph EXTERNAL["External Services"]
        GOOGLE["Google Authentication"]
        CARD["Card Payment Provider"]
        KOKO["Koko Payment Provider"]
    end

    WEB -->|"HTTPS / JSON"| API
    MOBILE -->|"HTTPS / JSON"| API

    API --> ROUTES
    ROUTES --> MIDDLEWARE
    MIDDLEWARE --> CONTROLLERS
    CONTROLLERS --> SERVICES
    SERVICES --> MODULES
    MODULES --> DATA
    DATA -->|"Prisma Queries"| DB

    AUTH <--> GOOGLE
    PAYMENTS <--> CARD
    PAYMENTS <--> KOKO
    UPLOADS <--> OBJECT
    UPLOADS --> DATA
```

### 9.2 Customer Quotation-to-Order Flow

```mermaid
flowchart TD
    A["Customer selects a product"]
    B["Customer configures product options"]
    C["Customer uploads artwork / reference files"]
    D["Customer submits quotation request"]
    E["Backend validates request"]
    F["Quotation is created"]
    G["Administrator reviews quotation"]
    H["Quotation details are sent to customer"]
    I{"Customer decision"}
    J["Quotation accepted"]
    K["Quotation rejected"]
    L["Create associated order<br/>within database transaction"]
    M["Order created successfully"]
    N["Customer proceeds with payment"]

    A --> B --> C --> D --> E --> F --> G --> H --> I
    I -->|"Accept"| J
    I -->|"Reject"| K
    J --> L --> M --> N
```

### 9.3 Backend Layered Architecture

```mermaid
flowchart TD
    CLIENT["Web / Mobile Client"]
    ROUTES["Routes"]
    MIDDLEWARE["Middleware"]
    CONTROLLERS["Controllers"]
    SERVICES["Services"]
    REPOSITORIES["Data Access Layer"]
    PRISMA["Prisma ORM"]
    DATABASE[("PostgreSQL")]

    CLIENT --> ROUTES
    ROUTES --> MIDDLEWARE
    MIDDLEWARE --> CONTROLLERS
    CONTROLLERS --> SERVICES
    SERVICES --> REPOSITORIES
    REPOSITORIES --> PRISMA
    PRISMA --> DATABASE
```

---

## 10. Future Improvements

The initial architecture is designed to support future improvements without introducing unnecessary complexity into the MVP.

The following capabilities may require additional components, integrations, or architectural changes.

### 10.1 Advanced Administrator Roles

Introduce more detailed administrative roles and permissions if the business requires different levels of access.

For example:
- Super Administrator.
- Product Manager.
- Quotation Manager.
- Order Manager.
- Finance Manager.

These roles are not part of the currently finalized initial role model.

### 10.2 Expanded Mobile Platform Support

Extend the React Native application to support iOS in addition to Android.

### 10.3 Advanced Notification System

Introduce dedicated notification capabilities for:

- Email notifications.
- Push notifications.
- SMS notifications.
- Quotation updates.
- Order status changes.
- Payment confirmations.

A background job processing mechanism may be introduced when asynchronous processing becomes necessary.

### 10.4 Advanced Analytics and Reporting

Introduce more advanced business reporting, dashboards, and analytical capabilities.

### 10.5 Improved Search

Introduce dedicated search infrastructure if product catalogs and search requirements become too complex for PostgreSQL-based searching.

### 10.6 Microservices Architecture

If the platform grows significantly, selected business modules may be extracted into independent services.

Potential candidates include:

- Payment Service.
- Notification Service.
- File Processing Service.

This transition should only occur when independent deployment, scaling, or operational requirements justify the additional complexity.

### 10.7 Background Processing

Introduce a job queue for time-consuming or asynchronous tasks such as:

- Image processing.
- File validation and scanning.
- Email delivery.
- Report generation.
- Notification delivery.

### 10.8 Advanced Monitoring and Observability

Introduce centralized logging, application performance monitoring, error tracking, metrics, and distributed tracing as the system grows.

### 10.9 Infrastructure and Deployment Improvements

Introduce additional infrastructure capabilities when required:

- CI/CD automation.
- Automated deployment.
- Containerization.
- Horizontal scaling.
- Database backup and recovery automation.
- Cloud infrastructure management.

### 10.10 Production Workflow Improvements

Introduce a more detailed production workflow when the business finalizes its manufacturing stages and status requirements.

The exact production statuses are not finalized in the initial architecture.

---

## 11. Architecture Summary

CraftFlow uses a modular monolithic architecture with a shared REST API serving both web and Android clients.

The backend is developed using Node.js, Express, and TypeScript. PostgreSQL provides relational data storage, Prisma handles database access, and private object storage handles uploaded files.

The backend is organized into separate layers and business modules to maintain clear responsibilities, security, maintainability, and extensibility.

This architecture provides a practical foundation for developing the CraftFlow MVP while allowing future expansion as business and technical requirements evolve.