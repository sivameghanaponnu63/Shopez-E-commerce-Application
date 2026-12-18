# M6 – API and Demo Guide

Base URL: `http://localhost:5000/api`

- POST `/auth/register`
- POST `/auth/login` with `{ "identifier": "email-or-username-or-phone", "password": "..." }`
- GET `/auth/me` (Bearer token)
- GET `/products`, GET `/products/:id`
- POST `/products` (seller; multipart form field `images`)
- GET/POST `/cart`, POST `/cart/items`, PATCH/DELETE `/cart/items/:itemId`
- GET/POST `/cart/wishlist`
- POST `/orders/checkout`
- GET `/orders/mine`, `/orders/seller`, `/orders/delivery`
- PATCH `/orders/:id/status`, `/orders/:id/assign`
- POST `/orders/:id/verify-delivery`
- GET `/admin/dashboard`, `/admin/users`, `/admin/categories`

Send JWT in `Authorization: Bearer <token>`.
