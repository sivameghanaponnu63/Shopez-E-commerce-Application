# Deployment Guide

## MongoDB Atlas
1. Create a cluster and database user.
2. Configure Network Access securely.
3. Copy the MongoDB connection string.
4. Set it as `MONGO_URI` in Render environment variables.

## Render backend
1. Connect the GitHub repository.
2. Set root directory to `server`.
3. Build command: `npm install`.
4. Start command: `npm start`.
5. Set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `NODE_ENV=production`.
6. Deploy and verify `/api/health`.

## Vercel frontend
1. Import the repository.
2. Set root directory to `client`.
3. Build command: `npm run build`; output directory: `dist`.
4. Set `VITE_API_URL` to the deployed Render API base plus `/api`.
5. Deploy and verify login and catalog calls.

## Important
Configure the Render `CLIENT_URL` to the exact Vercel origin. Never put database credentials or JWT secrets in frontend environment variables. Local disk uploads may be ephemeral on hosting platforms; configure cloud object storage before production.
