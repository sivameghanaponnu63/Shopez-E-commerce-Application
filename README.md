# ShopeZSphere – MERN E-Commerce & Inventory Management

A role-based multi-vendor marketplace starter built with React, Express, Node.js and MongoDB.

## Prerequisites
- Node.js 20 LTS or newer
- npm
- MongoDB local instance or MongoDB Atlas database

## Setup

### 1. Backend
```bash
cd server
npm install
cp .env.example .env
# Set MONGO_URI and a long random JWT_SECRET in .env
npm run seed
npm run dev
```
API: http://localhost:5000/api/health

### 2. Frontend
Open another terminal:
```bash
cd client
npm install
cp .env.example .env
npm run dev
```
Frontend: http://localhost:5173

## Demo accounts
Run `npm run seed` to create demo accounts. Passwords are intentionally unique per role and shown in `server/seed.js`. Change them immediately for any shared or deployed environment.

## Implemented API areas
- `/api/auth`: register, login, current user
- `/api/products`: public catalog and seller product management
- `/api/cart`: cart and wishlist
- `/api/orders`: checkout, customer/seller/delivery/admin order flows
- `/api/admin`: dashboard, users and categories

## Important limitations before production
- UPI and PhonePe are demo transaction references, not real payment processing.
- Email/SMS OTP and Google OAuth are not implemented in this starter.
- Product image upload is local disk storage. Use object storage (for example S3 or Cloudinary) for production deployments.
- Order stock operations should be upgraded to MongoDB transactions with a replica-set deployment and idempotency protection.
- Add seller onboarding/approval, payout ledger, return inspection/refund workflow, notification delivery, audit logs, automated tests and production observability before public launch.
- Never commit `.env`, credentials, real customer data, or production secrets.
