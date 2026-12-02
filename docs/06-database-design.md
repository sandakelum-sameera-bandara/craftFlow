# CraftFlow - Database Design

## 1. Introduction

CraftFlow needs a relational database because its data is connected through clear business relationships. A customer can submit quotations and place orders; each quotation and order can contain multiple product items; products belong to categories and can have configurable options; and orders can have multiple payment records.

PostgreSQL provides relational integrity, transactions, constraints, and support for structured and semi-structured data. JSONB is used for the selected product specifications captured on quotation and order items. Prisma is used as the ORM to define the application data model and access PostgreSQL.

The database stores artwork metadata and storage references. The actual uploaded artwork files are stored outside PostgreSQL in object storage.

## 2. Database Technology

- **Database:** PostgreSQL
- **ORM:** Prisma
- **Primary key type:** UUID
- **Money:** `DECIMAL(12,2)`
- **Flexible item specifications:** `JSONB`
- **Date/time fields:** Prefer `TIMESTAMPTZ` so timestamps are stored consistently and interpreted with time-zone awareness.
- **Artwork storage:** Object storage; PostgreSQL stores metadata and the storage reference.

## 3. Entities

| Entity | Responsibility |
|---|---|
| User | Stores customer and administrator accounts |
| Category | Stores product categories |
| Product | Stores printing products |
| Option | Stores reusable option definitions, such as paper type or GSM |
| OptionValue | Stores selectable values belonging to an option, such as 250 GSM, 300 GSM, and 350 GSM |
| ProductOption | Junction table connecting products to available options, including whether an option is required for that product |
| Quotation | Stores a customer's quotation request and the quotation's overall amounts and status |
| QuotationItem | Stores each product and requested specifications in a quotation |
| ArtworkFile | Stores metadata and storage references for uploaded artwork |
| Order | Stores a confirmed customer order |
| OrderItem | Stores each agreed product, its specifications, quantity, and price snapshot |
| Payment | Stores payment attempts and payment records for an order |

The original 11 entities are retained. `OptionValue` is added as a supporting entity because an option definition and its selectable values are different concepts.

## 4. Entity Attributes

The following is the agreed logical design. Prisma field names may use the project's chosen naming convention, with mappings to database column names where needed.

### 4.1 users

- `id` - UUID, primary key
- `name` - customer or administrator name
- `email` - unique email address
- `password_hash` - nullable when the account uses an external authentication method
- `phone` - contact number
- `role` - account role, default `CUSTOMER`
- `google_id` - nullable unique Google account identifier
- `is_active` - whether the account is active
- `created_at`
- `updated_at`

### 4.2 categories

- `id` - UUID, primary key
- `name` - unique category name
- `slug` - unique URL-friendly name
- `description`
- `image_url`
- `is_active`
- `sort_order`
- `created_at`
- `updated_at`

### 4.3 products

- `id` - UUID, primary key
- `category_id` - foreign key to `categories.id`
- `name`
- `slug` - unique URL-friendly name
- `description`
- `image_url`
- `base_price` - nullable when the product is quotation-based or otherwise not priced by a single base amount
- `pricing_type` - pricing strategy, default `FIXED`
- `is_active`
- `created_at`
- `updated_at`

### 4.4 options

- `id` - UUID, primary key
- `name`
- `slug` - unique
- `description`
- `option_type` - describes the input/value type, such as a single selection or text input
- `created_at`
- `updated_at`

`options` does **not** contain `is_required`. Whether an option is required depends on the product, so that field belongs in `product_options`.

### 4.5 option_values

- `id` - UUID, primary key
- `option_id` - foreign key to `options.id`
- `value` - selectable value, such as `250 GSM`
- `is_active`
- `sort_order`
- `created_at`

A unique constraint on (`option_id`, `value`) prevents the same value from being added more than once for one option.

### 4.6 product_options

- `id` - UUID, primary key
- `product_id` - foreign key to `products.id`
- `option_id` - foreign key to `options.id`
- `is_required` - whether this option must be supplied for this product
- `sort_order`
- `created_at`

A unique constraint on (`product_id`, `option_id`) prevents duplicate mappings.

### 4.7 quotations

- `id` - UUID, primary key
- `user_id` - foreign key to `users.id`
- `quotation_number` - unique human-readable quotation identifier
- `status`
- `customer_notes`
- `admin_notes`
- `subtotal`
- `discount` - defaults to zero
- `total_amount`
- `valid_until`
- `created_at`
- `updated_at`

### 4.8 quotation_items

- `id` - UUID, primary key
- `quotation_id` - foreign key to `quotations.id`
- `product_id` - foreign key to `products.id`
- `quantity`
- `specifications` - JSONB containing the requested product specifications
- `unit_price` - may be null while the quotation has not yet been priced
- `total_price` - may be null while the quotation has not yet been priced
- `created_at`

One quotation can contain multiple quotation items.

### 4.9 artwork_files

- `id` - UUID, primary key
- `user_id` - foreign key to `users.id`
- `quotation_item_id` - nullable foreign key to `quotation_items.id`
- `order_item_id` - nullable foreign key to `order_items.id`
- `file_name`
- `file_url` - storage key or URL/reference to the stored file
- `file_type`
- `file_size`
- `uploaded_at`

The file itself is not stored as a PostgreSQL binary value. The application should validate that an artwork record is associated with the intended quotation item or order item. For this initial design, an artwork record should not be left unattached, and should not be attached to both item types at the same time unless a later workflow explicitly requires that.

### 4.10 orders

- `id` - UUID, primary key
- `user_id` - foreign key to `users.id`
- `quotation_id` - nullable, unique foreign key to `quotations.id`
- `order_number` - unique human-readable order identifier
- `status`
- `subtotal`
- `discount` - defaults to zero
- `total_amount`
- `delivery_address`
- `customer_notes`
- `created_at`
- `updated_at`

The nullable unique `quotation_id` supports the initial rule of at most one order per quotation. Multiple orders can still have a null `quotation_id` if the business later permits orders that do not originate from quotations.

### 4.11 order_items

- `id` - UUID, primary key
- `order_id` - foreign key to `orders.id`
- `product_id` - foreign key to `products.id`
- `product_name_snapshot` - product name as agreed when the order was created
- `quantity`
- `specifications` - JSONB snapshot of the agreed specifications
- `unit_price` - agreed unit price
- `total_price` - agreed line total
- `created_at`

The snapshot fields preserve the agreed order details if the catalogue product is renamed, repriced, or its current options change later. The `product_id` remains useful for linking the order item to the catalogue product, while the snapshot fields preserve the historical agreement.

### 4.12 payments

- `id` - UUID, primary key
- `order_id` - foreign key to `orders.id`
- `payment_reference` - nullable unique payment reference
- `payment_method`
- `payment_status`
- `amount`
- `currency` - defaults to `LKR`
- `transaction_id`
- `paid_at`
- `created_at`
- `updated_at`

An order can have multiple payment records. This supports advance and balance payments, as well as recording separate payment attempts. The application must validate that the cumulative successful payments do not exceed the amount due, subject to the payment and refund rules adopted by the business.

## 5. Primary Keys and Foreign Keys

Every entity has a UUID primary key named `id`. Primary keys uniquely identify rows and provide stable references between tables.

Foreign keys enforce the relationships between records:

- `products.category_id` references `categories.id`.
- `product_options.product_id` references `products.id`.
- `product_options.option_id` references `options.id`.
- `option_values.option_id` references `options.id`.
- `quotations.user_id` references `users.id`.
- `quotation_items.quotation_id` references `quotations.id`.
- `quotation_items.product_id` references `products.id`.
- `artwork_files.user_id` references `users.id`.
- `artwork_files.quotation_item_id` references `quotation_items.id`.
- `artwork_files.order_item_id` references `order_items.id`.
- `orders.user_id` references `users.id`.
- `orders.quotation_id` references `quotations.id` and is unique but nullable.
- `order_items.order_id` references `orders.id`.
- `order_items.product_id` references `products.id`.
- `payments.order_id` references `orders.id`.

Unique constraints also apply to user email, Google ID when present, category name and slug, product slug, option slug, quotation number, order number, payment reference when present, and the two junction-table/value uniqueness combinations described above.

## 6. Entity Relationships

| Relationship | Cardinality | Explanation |
|---|---|---|
| Category to Product | 1:N | One category can contain many products; each product belongs to one category |
| Product to Option | N:M | Products can offer multiple options, and options can be reused by multiple products; `product_options` resolves this relationship |
| Option to OptionValue | 1:N | One option can have multiple selectable values |
| User to Quotation | 1:N | One user can submit multiple quotations |
| Quotation to QuotationItem | 1:N | One quotation contains one or more quotation items |
| Product to QuotationItem | 1:N | A product can appear in many quotation items |
| User to Order | 1:N | One user can place multiple orders |
| Quotation to Order | 1:0..1 | A quotation can produce at most one order; an order may have no originating quotation |
| Order to OrderItem | 1:N | One order contains one or more order items |
| Product to OrderItem | 1:N | A product can be referenced by many order items |
| Order to Payment | 1:N | One order can have multiple payment records |
| User to ArtworkFile | 1:N | One user can upload multiple artwork files |
| QuotationItem to ArtworkFile | 1:N, optional | A quotation item can have attached artwork files |
| OrderItem to ArtworkFile | 1:N, optional | An order item can have attached artwork files |

The two nullable artwork foreign keys allow artwork to be associated with a quotation item or an order item. Application validation should enforce the intended attachment rule.

## 7. Database Normalisation

The design aims to follow the first three normal forms where practical:

- **First Normal Form (1NF):** Each column stores a single value or a defined structured value. Repeating product rows are represented by quotation items and order items rather than multiple product columns on the parent record.
- **Second Normal Form (2NF):** Product-option mappings are stored in `product_options`; option values are stored in `option_values`. Attributes describing a product-option relationship, such as `is_required`, belong to the junction table.
- **Third Normal Form (3NF):** Reusable category and option definitions are stored separately from products. Selectable values are separated from option definitions.

`specifications` uses JSONB because the attributes selected for different printing products can vary. This is a deliberate flexible-data choice, not a replacement for relational entities such as products, options, or option values. The application should validate the JSONB structure against the relevant product option definitions.

## 8. Transactional Data and Historical Snapshots

Quotation and order data must preserve what the customer requested and what the business agreed.

- `quotations` stores the quotation-level customer, status, notes, validity, and totals.
- `quotation_items` stores each requested product, quantity, specifications, and quoted prices.
- When a quotation is accepted, the system creates an order and copies the agreed item details into `order_items`.
- `order_items.product_name_snapshot`, `specifications`, `quantity`, `unit_price`, and `total_price` preserve the accepted agreement even if the product catalogue changes later.
- `orders` stores the order-level totals and customer/order details.
- `payments` stores individual payment records against the order, allowing advance and balance payments.

The creation of an order from an accepted quotation should run in a database transaction. The transaction should verify that the quotation is eligible for acceptance, create the order, copy all accepted quotation items, and update the quotation status. The unique `orders.quotation_id` constraint provides a database-level safeguard against creating two orders from the same quotation.

### Database consistency scenario

A customer requests 1,000 business cards and 500 flyers, and the administrator issues a quotation. The customer accepts it.

1. The original quotation header is stored in `quotations`.
2. The two requested products and their specifications are stored as two rows in `quotation_items`.
3. The resulting confirmed order is stored in `orders`.
4. The two accepted order lines are stored as two rows in `order_items`.
5. The agreed prices are preserved in `order_items.unit_price` and `order_items.total_price`; the order-level totals are stored in `orders.subtotal`, `orders.discount`, and `orders.total_amount`. The product name and specifications are preserved in `order_items.product_name_snapshot` and `order_items.specifications`.

No additional table is required for this scenario.

## 9. Deletion and Historical Record Policy

Historical business records should not disappear because a user or administrator removes a catalogue item or account.

- Prefer deactivation (`is_active = false`) for users, categories, products, options, and option values instead of deleting records that have been used.
- Do not cascade-delete quotations, quotation items, orders, order items, or payments as part of routine catalogue or account deletion.
- Use restrictive foreign-key deletion behaviour for records referenced by historical transactions. A referenced product or user should not be physically deleted while historical records depend on it.
- Any exceptional retention or anonymisation process must be designed separately and must preserve financial and order-history requirements.
- Artwork object-storage deletion must be coordinated with the database record so that the database does not retain a broken storage reference.

## 10. ER Diagram

The final DBML source for the diagram is maintained in `06-database-design.dbml` (or can be pasted into the existing dbdiagram.io project).

Existing dbdiagram.io project:
https://dbdiagram.io/d/6b0a4fed4af980b2fbb0d0f9

The ERD includes all original entities plus `option_values`, primary keys, foreign keys, the `product_options` junction table, quotation/order item relationships, artwork links, and payment relationships.

## 11. Open Design Decisions

The core relational structure is defined, but the following business and implementation decisions remain open. They should be confirmed before implementation rather than guessed in the schema.

1. **Option pricing:** Will option values have fixed additional prices, percentage adjustments, or product-specific prices? If so, design a product-specific option-value pricing/availability mapping table when the pricing rules are confirmed.
2. **Quotation snapshots:** Should quotation items also store a product-name snapshot so the original quotation display remains unchanged after catalogue renaming? The current design retains `product_id`, specifications, and quoted prices; adding `product_name_snapshot` to `quotation_items` is a reasonable next decision if immutable quotation presentation is required.
3. **Artwork attachment rule:** Can one artwork file be reused across quotation and order stages, or should the order stage create a separate file record/reference? The current design expects each record to be attached to one item stage.
4. **Order origin:** Can customers create orders without an accepted quotation, or must every order originate from a quotation? `quotation_id` is nullable to allow either path.
5. **Order and production statuses:** Confirm the allowed status values and valid transitions before implementing status changes.
6. **Payment lifecycle:** Confirm payment provider flows, payment failure/retry handling, refunds, and how advance and balance amounts are calculated.
7. **Deletion and retention:** Confirm account closure, data retention, and any required anonymisation policy.
8. **Address handling:** Decide whether a single delivery-address text snapshot is sufficient for the MVP or whether a reusable address entity is required.
9. **Option value enforcement:** Confirm which option types use predefined `option_values` and which allow customer-entered values.

## 12. Implementation Constraints and Validation

The database structure alone does not enforce every business rule. The backend must validate:

- `quantity` is a positive integer.
- Monetary amounts are non-negative and calculated consistently.
- Required product options are supplied.
- Selected option values belong to the selected option and are active; product-specific availability must also be checked when that mapping is introduced.
- A quotation has at least one quotation item before it is issued.
- An order created from a quotation copies the accepted item details and prices.
- A quotation can be converted into no more than one order.
- An artwork record is attached to the intended item and valid file metadata is recorded.
- Payment totals and payment state transitions are consistent with the order balance.

Database-level `CHECK` constraints should be added for simple invariants such as positive quantities and non-negative amounts when the Prisma migration strategy supports them. More complex workflow rules should be enforced in transactional backend logic.
