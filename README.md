# Silu Films Studio

Static site (index.html, style.css, script.js, images/) plus Vercel serverless functions in /api that use MongoDB.

## MongoDB setup
1. Create a free cluster at mongodb.com/atlas. Create a database user. Under Network Access allow 0.0.0.0/0.
2. Copy the connection string.
3. Seed the gallery once (adds the 9 photos to the `photos` collection):
   `npm install` then `MONGODB_URI="your-string" node scripts/seed.js`
4. On Vercel: Project Settings, Environment Variables, add `MONGODB_URI` (and optional `MONGODB_DB`). Redeploy.

## Collections
- `photos`: gallery items shown on the site (title, category, image path, order). Add more with MongoDB Compass or Atlas.
- `bookings`: every booking request. Price is recalculated on the server.

## Deploy
Push to GitHub, import on vercel.com, Framework Preset: Other, Deploy.

## Still to add for production
Real Google sign-in (Firebase Auth or NextAuth), Razorpay order creation and verification in an /api function, and an admin page to view bookings.
