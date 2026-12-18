# M5 – Testing and Validation Plan

Run backend and frontend builds before testing. Validate:
1. Guest catalog browsing and product details.
2. Registration, login, invalid credentials and blocked account.
3. Role restrictions (customer cannot call admin endpoints).
4. Cart add/update/remove and wishlist toggle.
5. Checkout rejects empty cart and insufficient stock.
6. Seller can modify only their own products.
7. Delivery partner can verify only assigned order OTP.
8. Admin can manage users and categories.
9. Missing routes return 404 and invalid requests return useful errors.

This document is a test plan, not a claim that tests have already passed. Execute tests against your own configured database before deployment.
