# M1 – Requirements and Roles

## Objective
Build a secure multi-vendor e-commerce platform with inventory and order workflows.

## Roles
- Guest: browse and search active products.
- Customer: manage cart, wishlist, checkout, orders and returns.
- Seller: manage own products, stock and order processing.
- Delivery partner: view assigned orders and verify delivery OTP.
- Admin: manage users, categories, delivery assignments and platform analytics.

## Non-functional requirements
Security through password hashing, JWT authentication and role authorization; responsive UI; API validation; database indexes; environment-based configuration; error handling; maintainable MVC structure.

## Scope boundaries
Real payment gateway, production OAuth, SMS/email OTP, payouts, cloud image storage and full notification provider integrations require external provider credentials and separate implementation.
