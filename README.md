# TripNest: Travel Planning and Booking Platform

Capstone Project 7, Full-Stack Web Development. Travellers explore destinations, plan day-wise itineraries and send booking requests. Travel partners publish packages and respond to bookings. Admins manage users, content and reports. All payments are simulated.

## Tech stack

| Layer | Used |
| --- | --- |
| Frontend | React 18, React Router 6, Bootstrap 5, Vite |
| Backend | Node.js, Express 4 |
| Database | MongoDB with Mongoose 8 |
| Authentication | JSON Web Tokens, bcryptjs |

## Features

- Register, login, logout, forgot and reset password, change password
- Three roles (admin, partner, traveller) enforced on the backend with ownership checks
- Traveller profile, preferences and saved travellers
- Destination catalogue with images, best season, categories, search, filter and pagination
- Packages, hotels and activities with price, inclusions, availability, capacity and images
- Trip planner with day-wise itinerary: add, edit, delete, move between days and reorder
- Booking request with live seat availability, booking reference and status tracking
- Test payment with success and failure results (no card data collected)
- Traveller cancellation, partner confirm/reject/complete, admin status control
- Reviews for completed bookings and saved destinations
- Admin user management and reports
- Loading, empty and error states, notifications, delete confirmations, responsive layout

## Running locally

You need Node.js 18.11 or newer and MongoDB (local server or a MongoDB Atlas connection string).

```bash
npm run install-all
cp server/.env.example server/.env
npm run seed
npm run server
```

In a second terminal:

```bash
npm run client
```

Open http://localhost:5173. The API runs on http://localhost:5000.

`npm run seed` clears the database in `MONGO_URI` before adding demo data.

On Windows Command Prompt use `copy server\.env.example server\.env`.

## Environment variables

| File | Variable | Purpose |
| --- | --- | --- |
| server/.env | PORT | API port |
| server/.env | MONGO_URI | MongoDB connection string |
| server/.env | JWT_SECRET | Secret used to sign tokens, set your own long random value |
| server/.env | JWT_EXPIRES_IN | Token lifetime |
| server/.env | CLIENT_URL | Frontend origin allowed by CORS |
| server/.env | SHOW_RESET_LINK | `true` shows the password reset link on screen for local demos because no email service is connected. Use `false` on a public deployment |
| client/.env | VITE_API_URL | API base URL, only needed when the frontend and backend are hosted separately |

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@travel.test | Admin@123 |
| Travel partner (mountain, heritage, wildlife) | partner@travel.test | Partner@123 |
| Travel partner (beach, spiritual, city) | coastal@travel.test | Partner@123 |
| Traveller | traveller@travel.test | Traveller@123 |
| Traveller | explorer@travel.test | Traveller@123 |

These are sample accounts for local demonstration. Change them before sharing a live deployment.

## Demonstration of the complete workflow

1. Log in as `partner@travel.test`, add a destination and a package.
2. Log out and register a new traveller.
3. Search destinations, open one, save it and choose **Plan a trip**.
4. Create the trip, add activities on different days and reorder them.
5. Open the package, choose **Book now**, pick a date and travellers, submit the request.
6. On the booking page run a failed test payment, then a successful one.
7. Log in as the partner who owns the package and confirm the booking.
8. Log in as the traveller and view the confirmed booking and itinerary.
9. Log in as admin and mark the booking completed (a partner can do this only after the travel dates have passed).
10. Log in as the traveller and submit a review.
11. As admin, open Reports and Users.

The seeded traveller already has completed bookings, so a review can be tried immediately.

## Booking rules

| From | To | Who |
| --- | --- | --- |
| pending | confirmed | owning partner or admin, after successful test payment |
| pending | rejected | owning partner or admin |
| pending, confirmed | cancelled | traveller before the travel date, or admin |
| confirmed | completed | owning partner after the end date, or admin |

A paid booking that is rejected or cancelled is marked refunded. Pending and confirmed bookings on overlapping dates reduce the seats available.

## Deployment

1. Create a free cluster on MongoDB Atlas and copy the connection string.
2. Deploy `server` on Render or Railway with build command `npm install`, start command `npm start` and the server variables above.
3. Deploy `client` on Vercel or Netlify with build command `npm run build`, output folder `dist` and `VITE_API_URL=https://your-api-host/api`.
4. Set `CLIENT_URL` on the server to the frontend address.

## Folder structure

```
client/src
  assets  components  context  hooks  pages  services
server
  config  controllers  middleware  models  routes  utils
docs
  API.md  DATABASE.md  postman_collection.json
```

## Credits

Destination photographs are loaded from Wikimedia Commons (Baga Beach, Manali, Hawa Mahal, Ranthambore tiger, Lakshman Jhula, Varanasi ghats and Marina Bay Singapore). They are free-licensed images by their respective photographers, and each file page on commons.wikimedia.org lists the author and licence. Open source libraries: React, React Router, Vite, Bootstrap, Express, Mongoose, jsonwebtoken, bcryptjs, cors and dotenv. The SVG drawings in `client/public/images` are made for this project and are shown only if a photo cannot load. Built with the help of an AI assistant (Claude).

## Running without Vite

`server/public` holds a ready-to-serve copy of the frontend, so the whole app can run with only the backend: `npm run seed`, then `npm run server`, then open http://localhost:5000. The page loads React, React Router and Bootstrap from public CDNs, so it needs an internet connection. Use `npm run client` instead when you want to edit the React code in `client/src` with live reload. The copy in `server/public` is generated from `client/src` and does not update when the source changes.
