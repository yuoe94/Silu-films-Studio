# Silu Films Studio

A photography and film studio website for weddings, anniversaries, birthdays and reels. It has a scroll-animated portfolio, packages with pricing, online booking, and a MongoDB database behind it.

**Live site:** https://silufilmsstudio45.vercel.app/

## Features
- Animated intro with light streaks and the studio name
- Hero section with a floating portrait card
- **Signature Moments**: photo cards that slide sideways as you scroll
- Quote section with photos that rise and stack on scroll
- Packages: Silver, Gold, Platinum, and Reels & edits, each with price, deliverables and duration
- Booking form with live total, 30% advance, add-ons (reel, drone, album, same-day edit)
- Pay advance online (Razorpay, demo) or request a private cash booking
- Gmail sign-in (demo) and a "Your bookings" list
- FAQ and contact section
- Mobile friendly, respects reduced-motion settings

## Tech stack
- HTML, CSS and vanilla JavaScript (no framework)
- Fonts: Playfair Display and Poppins (Google Fonts)
- Backend: Vercel serverless functions (`/api`)
- Database: MongoDB Atlas

## Project structure
```
silufilms-studio/
├── index.html          page content
├── style.css           design and animations
├── script.js           scroll effects, gallery, booking, sign-in
├── images/             studio photos (photo1.jpg to photo9.jpg)
├── api/
│   ├── _db.js          MongoDB connection
│   ├── photos.js       GET gallery photos
│   └── bookings.js     POST a booking, GET bookings by email
├── scripts/seed.js     adds the photos to MongoDB (run once)
├── package.json        dependencies (mongodb)
└── .env.example        environment variable template
```

## Run locally
1. Install Node.js and the Vercel CLI: `npm i -g vercel`
2. Install packages: `npm install`
3. Copy `.env.example` to `.env` and fill in your MongoDB details.
4. Start the dev server: `vercel dev`

Opening `index.html` directly also works. The site then uses the built-in photos and saves bookings in the browser only.

## MongoDB setup
1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Create a database user, and under Network Access allow `0.0.0.0/0`.
3. Copy the connection string.
4. Add the 9 gallery photos to the database (run once):
   ```bash
   MONGODB_URI="your-connection-string" node scripts/seed.js
   ```
5. In Vercel, open Project Settings, then Environment Variables, and add:
   - `MONGODB_URI` : your connection string
   - `MONGODB_DB` : `silufilms` (optional)
6. Redeploy.

### Collections
| Collection | Purpose |
|---|---|
| `photos` | Gallery items: title (`t`), category (`c`), image path (`u`), `order` |
| `bookings` | Booking requests: name, phone, email, event, package, add-ons, date, total, advance, status |

Booking prices are recalculated on the server, so visitors cannot change the amount.

## Add or change photos
1. Put the image in the `images/` folder.
2. Add a document to the `photos` collection, for example:
   ```json
   { "t": "Haldi ceremony", "c": "Wedding", "u": "images/photo10.jpg", "order": 10 }
   ```

## Deploy
1. Push this folder to GitHub.
2. On [vercel.com](https://vercel.com), choose Add New, then Project, and import the repo.
3. Framework Preset: **Other**. Leave build settings empty. Deploy.

Every commit to the `main` branch redeploys the site automatically.

## Security notes
- Never commit a `.env` file. It is listed in `.gitignore`.
- Keep the MongoDB connection string and any Razorpay secret key in Vercel environment variables only.

## Roadmap
- [ ] Real Google sign-in (Firebase Auth or NextAuth)
- [ ] Razorpay order creation and payment verification in an `/api` function
- [ ] Admin page to view and manage bookings
- [ ] Email or WhatsApp notification for new bookings
- [ ] Video reels section

## Contact
Silu Films Studio, Bhubaneswar, Odisha. Update the phone number and email in `index.html` before launch.
