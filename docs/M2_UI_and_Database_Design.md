# M2 – UI and Database Design

## Collections
User, Category, Product, Cart, Wishlist, Order, Review and StockMovement.

## Main relationships
- User (seller) 1-to-many Product
- Category 1-to-many Product
- User (customer) 1-to-1 Cart and Wishlist
- User (customer) 1-to-many Order
- Order embeds purchased item snapshots and references sellers/products
- Product 1-to-many StockMovement

## UI areas
Public storefront and product detail; customer authentication, cart, checkout and orders; seller workspace; delivery workspace; admin workspace.
