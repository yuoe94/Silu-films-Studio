# Silu Films Studio

Photography and film studio website: animated portfolio, packages, booking form, Gmail sign-in (demo) and Razorpay payment (demo).

## Run locally
Open `index.html` in a browser.

## Deploy
1. Push this folder to GitHub.
2. On vercel.com choose Add New, Project, import the repo.
3. Framework Preset: Other. Leave build settings empty. Click Deploy.

## Next steps (real features)
- Google sign-in: Firebase Authentication.
- Bookings database: Firebase Firestore or Supabase.
- Razorpay: create the order on a server (Vercel `/api` function), then open Razorpay Checkout with `https://checkout.razorpay.com/v1/checkout.js`. Keep the secret key in Vercel environment variables, never in `index.html`.
