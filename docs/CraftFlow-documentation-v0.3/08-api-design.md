# CraftFlow - API Design

## 1. Introduction

## 2. API Design Principles

## 3. API Base URL and Versioning

## 4. Authentication

## 5. HTTP Methods

## 6. HTTP Status Codes

## 7. API Response Format

## 8. Error Response Format

## 9. API Endpoints

### Authentication
Method		Endpoint				            Purpose					                Access

POST		/api/v1/auth/register/			    Register customer			            public
POST		/api/v1/auth/login/			        Customer login				            public
POST		/api/v1/auth/google/			    Google authentication			        public
POST		/api/v1/auth/refresh/			    Refresh session/token			        session-dependent
POST		/api/v1/auth/logout/			    End authenticated session		        authenticated


### Categories
Method		Endpoint				            Purpose					                Access

GET		    /api/v1/categories/			        List categories				            public
GET		    /api/v1/categories/:id/products/	Products in category			        public
POST		/api/v1/admin/categories/		    Create categories			            Admin

### Products
Method		Endpoint				            Purpose					                Access

GET		    /api/v1/products/			        List active products			        public
GET		    /api/v1/products/:id			    Product details				            public
POST		/api/v1/admin/products/			    Create products				            Admin
PATCH		/api/v1/admin/products/:id/		    Update products				            Admin
PATCH		/api/v1/admin/products/:id/status	Activate/deactivate product		        Admin


### Product Options
Method		Endpoint				            Purpose					                Access

GET		    /api/v1/products/:id/options		Get available product options	        Public
POST		/api/v1/admin/options			    Create reusable option			        Admin
POST		/api/v1/admin/products/:id/options	Assign option to product		        Admin
POST		/api/v1/admin/options/:id/values	Create selectable option value	        Admin


### Quotations
Method		Endpoint				            Purpose					                Access

POST		/api/v1/quotations			        Submit quotation request		        Customer
GET		    /api/v1/quotations			        List own quotations			            Customer
GET		    /api/v1/quotations/:id			    View own quotation			            Owner/Admin
GET		    /api/v1/admin/quotations		    List all quotation requests		        Admin
PATCH		/api/v1/admin/quotations/:id/review	Move quotation into review		        Admin
POST		/api/v1/admin/quotations/:id/issue	Issue official quotation		        Admin
POST		/api/v1/quotations/:id/accept		Accept official quotation		        Owner
POST		/api/v1/quotations/:id/reject		Reject official quotation		        Owner


### Orders
Method		Endpoint				            Purpose					                Access

GET		    /api/v1/orders				        List own orders				            Customer
GET		    /api/v1/orders/:id			        View own order				            Owner/Admin
GET		    /api/v1/admin/orders			    List all orders				            Admin
PATCH		/api/v1/admin/orders/:id/status		Update production status		        Admin


### Payments
Method		Endpoint				            Purpose					                Access

POST		/api/v1/orders/:id/payments		    Initiate payment			            Customer
GET		    /api/v1/orders/:id/payments		    View payment records			        Owner/Admin
POST		/api/v1/payments/webhook		    Receive payment-provider notification	Verified provider


### Artwork Uploads
Method		Endpoint				            Purpose					                Access

POST 		/api/v1/uploads				        Upload artwork
GET  		/api/v1/artwork/:id			        List uploaded artworks
DELETE 		/api/v1/artwork/:id			        Delete uploaded artwork


## 10. Access Control

## 11. API Security Considerations

## 12. Pagination and Filtering