# CraftFlow - Database Design

## 1. Introduction

Explain why CraftFlow requires a relational database.

## 2. Database Technology

- Database: PostgreSQL
- ORM: Prisma

## 3. Entities

User                stores customer and administrator account
Category            stores product categories
Product             stores product details
ProductOption       connects products with available options
Option              stores reusable option definitions
Quotation           stores customer quotation request
QuotationItem       stores products and specifications in quotations
ArtworkFile         stores uploaded artwork metadata
Order               stores confirmed customer orders
OrderItem           stores agreed product details and prices
Payment             stores payment records

## 4. Entity Attributes

users
  id
  name
  email
  password_hash
  phone
  role
  google_id
  is_active
  created_at
  updated_at


categories
  id
  name
  slug
  description
  image_url
  is_active
  sort_order
  created_at
  updated_at


products
  id
  category_id
  name
  slug
  description
  image_url
  base_price
  pricing_type
  is_active
  created_at
  updated_at


options
  id
  name
  slug
  description
  option_type
  is_required
  created_at
  updated_at


product_options
  id
  product_id
  option_id
  is_required
  sort_order
  created_at
  indexes


quotations
  id
  user_id
  quotation_number
  status
  customer_notes
  admin_notes
  subtotal
  discount
  total_amount
  valid_until
  created_at
  updated_at


quotation_items
  id
  quotation_id
  product_id
  quantity
  specifications
  unit_price
  total_price
  created_at


artwork_files
  id
  user_id
  quotation_item_id
  order_item_id
  file_name
  file_url
  file_type
  file_size
  uploaded_at


orders
  id
  user_id
  quotation_id
  order_number
  status
  subtotal
  discount
  total_amount
  delivery_address
  customer_notes
  created_at
  updated_at


order_items
  id
  order_id
  product_id
  quantity
  specifications
  unit_price
  total_price
  created_at


payments
  id
  order_id
  payment_reference
  payment_method
  payment_status
  amount
  currency
  transaction_id
  paid_at
  created_at
  updated_at


## 5. Primary Keys and Foreign Keys

Explain how records are uniquely identified
and how tables are connected.

## 6. Entity Relationships

Document 1:1, 1:N and N:M relationships.

## 7. Database Normalisation

Explain the normalisation decisions.

## 8. Transactional Data

Explain how quotations and orders preserve
their agreed product specifications and prices.

## 9. ER Diagram

(https://dbdiagram.io/d/6b0a4fed4af980b2fbb0d0f9)

## 10. Open Design Decisions

List questions that still need business decisions.