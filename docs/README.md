# CraftFlow

CraftFlow is a planned full-stack custom printing product ordering and quotation management platform. It is intended to help customers browse and customize printing products, submit quotation requests, place orders, make payments, and track production progress. It will also provide administrators with tools to manage the product catalogue, quotations, orders, payments, and production updates.

## Main Capabilities

The initial release is designed to support the following capabilities:

### Customer Features
- Register and sign in using email and password, with planned Google authentication.
- Browse, search, and filter product categories and products.
- Customize products using available options.
- Upload artwork and reference files.
- Submit quotation requests containing one or more product items.
- Review, accept, or reject issued quotations.
- View orders, payment records, and production progress.
- Manage customer profile information.

### Administrator Features
- Manage product categories, products, and customization options.
- Configure product pricing information.
- Review quotation requests and issue quotations.
- Manage orders and payment records.
- Update production progress.
- Access relevant customer and business information.

These are planned capabilities, not claims that the features have already been implemented.

## Technology Stack

| Area | Technology |
|---|---|
| Web application | React, TypeScript |
| Android application | React Native, Expo, TypeScript |
| Backend | Node.js, Express.js, TypeScript |
| API | REST API, JSON, HTTPS in production |
| Database | PostgreSQL |
| ORM | Prisma |
| File storage | Private object storage (provider to be selected) |
| External integrations | Google authentication, card payments, and Koko payments (planned) |

## High-Level Architecture

CraftFlow is designed as a **modular monolithic application**.

- The React web application will provide the customer storefront and administrator dashboard.
- The React Native and Expo application will provide customer-facing Android functionality.
- Both clients will communicate with one shared backend REST API.
- The Node.js and Express backend will contain separate business modules for authentication, users, catalog, pricing, quotations, orders, payments, and uploads.
- Prisma will provide database access to PostgreSQL.
- Private object storage will hold uploaded artwork and reference files; PostgreSQL will store their metadata and storage references.

The web and mobile clients will not connect directly to the database. Business rules, authorization, and authoritative pricing calculations will be enforced by the backend.

## Project Applications

The planned system consists of:

- Customer web application.
- Administrator dashboard (within the web application).
- Customer Android application.
- Shared backend REST API.

## Documentation

Project documentation is maintained in the [`docs/`](docs/README.md) directory.

### Project Overview
- [Project Charter](docs/01-project-charter.md)
- [Software Requirements Specification (SRS)](docs/02-srs.md)

### Business Requirements
- [User Roles](docs/03-user-roles.md)
- [User Workflows](docs/04-user-workflows.md)
- [Use Cases and Business Rules](docs/07-use-cases-and-business-rules.md)

### Technical Design
- [System Architecture](docs/05-system-architecture.md)
- [Database Design](docs/06-database-design.md)
- [API Design](docs/08-api-design.md)
- [Security Design](docs/09-security-design.md)

### Project Quality
- [Requirements Traceability Matrix](docs/10-requirements-traceability.md)

## Current Project Status

**Status: Planning and system design**

The project is currently in the requirements analysis and system design stage.

- Initial project requirements and business workflows have been documented.
- The system architecture and proposed technology stack have been defined.
- The initial database design and API specification have been drafted.
- Use cases, business rules, security design, and requirements traceability are being documented and reviewed.
- Application implementation has not yet started.
- External service providers and several detailed business and technical decisions remain to be finalized.

The documentation describes the intended initial release. A capability should only be considered implemented when its code has been developed, integrated, and verified.
