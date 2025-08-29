# Streaming Platform Backend

A backend API for a streaming platform similar to Disney+ Hotstar. Built with **Node.js**, **Express.js**, and **SQLite**.

## 🚀 Features

* User authentication (JWT)
* Multi-profile support (up to 7 profiles per account)
* Subscription management (Mobile, Super, Premium)
* Content browsing (movies, shows, sports, channels)
* Multi-language audio & subtitles
* Live & VOD support
* Watch history & watchlist
* Device limit enforcement
* Geo-restriction middleware
* Real-time live sports score updates

## 🛠 Tech Stack

* **Backend Framework**: Node.js + Express.js
* **Database**: SQLite (schema + seed data included)
* **Authentication**: JWT
* **Security**: bcrypt (password hashing), input sanitization
* **Validation**: Request body validation middleware

## 📂 Project Structure

```
streaming-platform-backend/
├── src/
│   ├── config/            # Database config
│   ├── controllers/       # Controllers for each module
│   ├── middleware/        # Auth, subscription, device, geo, error handler
│   ├── models/            # DB models/queries
│   ├── routes/            # Route definitions
│   ├── utils/             # Helpers, DRM, constants
│   └── app.js             # Express app entry
├── database/
│   ├── schema.sql         # Database schema
│   └── seeds.sql          # Sample seed data
├── .env                   # Environment variables
├── package.json           # Dependencies & scripts
└── README.md
```

## ⚙️ Setup Instructions

### 1. Clone Repository

```bash
git https://github.com/PhyG0/streaming-backend-assignment-3.git
cd streaming-platform-backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Database

```bash
sqlite3 database/streaming.db < database/schema.sql
sqlite3 database/streaming.db < database/seeds.sql
```

### 4. Configure Environment Variables

Create a `.env` file:

```
PORT=3000
JWT_SECRET=your_secret_key
DB_PATH=./database/streaming.db
```

### 5. Run Server

```bash
npm start
```

Server will run on **[http://localhost:3000](http://localhost:3000)**

---

## 🗄 Database Design

The schema includes the following major entities:

* **Users** – Account info, subscriptions, preferences, devices
* **Profiles** – Multiple profiles per user (kids/adult, avatars, language preferences)
* **Content** – Movies, shows, sports, live channels
* **Series & Seasons** – Show/season/episode hierarchy
* **Sports Events** – Live/upcoming/completed matches, teams, tournaments
* **Languages** – Audio and subtitle options
* **Watch History** – Resume progress tracking
* **Watchlist** – Saved content
* **Subscriptions** – Plans, pricing, features, limitations

> See `database/schema.sql` for complete schema and `database/seeds.sql` for sample data.

---

## 📖 API Documentation

### 1. Authentication

* `POST /api/auth/register` – Register new user
* `POST /api/auth/login` – Login user
* `POST /api/auth/verify-otp` – Verify OTP (mobile login)

### 2. Profiles

* `POST /api/profiles` – Create profile
* `GET /api/profiles` – Get all profiles
* `POST /api/profiles/:id/select` – Select profile
* `PUT /api/profiles/:id/settings` – Update profile

### 3. Content Browsing

* `GET /api/content/home` – Homepage sections
* `GET /api/content/movies` – Browse movies with filters
* `GET /api/content/shows` – Browse shows
* `GET /api/content/sports` – Browse sports

### 4. Content Details

* `GET /api/content/:id` – Content details
* `GET /api/content/:id/seasons` – Get show seasons
* `GET /api/content/season/:seasonId/episodes` – Get episodes

### 5. Streaming

* `GET /api/stream/:contentId` – Get streaming URL
* `POST /api/stream/heartbeat` – Update viewing progress

### 6. Live Sports

* `GET /api/sports/live` – Get live sports events
* `GET /api/sports/:matchId/scorecard` – Get live scorecard

### 7. Watchlist

* `POST /api/watchlist/add` – Add content to watchlist
* `GET /api/watchlist` – Get user watchlist
* `DELETE /api/watchlist/:contentId` – Remove from watchlist

### 8. Search

* `GET /api/search` – Search across content
* `GET /api/search/trending` – Trending searches

### 9. Channels

* `GET /api/channels` – Browse live TV channels
* `GET /api/channels/:id/epg` – Get EPG for a channel

### 10. Subscriptions

* `GET /api/subscription/plans` – Get subscription plans
* `POST /api/subscription/upgrade` – Upgrade subscription

---

## ⚡ Middleware

* **auth.js** – JWT authentication
* **subscription.js** – Verify subscription access
* **deviceLimit.js** – Enforce device limits
* **geoRestriction.js** – Geo-blocking logic
* **errorHandler.js** – Unified error responses

---

## 🔒 Security

* Password hashing (bcrypt)
* JWT-based authentication
* SQL injection prevention
* Input validation
* DRM token support

---

## 📌 Error Handling

* **400** Bad Request – Invalid input
* **401** Unauthorized – Missing/invalid token
* **403** Forbidden – Subscription required/expired
* **404** Not Found – Content not found
* **409** Conflict – Device limit exceeded
* **410** Gone – Content removed
* **429** Too Many Requests – Rate limited
* **451** Unavailable For Legal Reasons – Geo-blocked
* **500** Internal Server Error

---

## 📦 Deliverables

* Complete backend source code
* SQLite schema + seed data
* Postman collection with all APIs
* Documentation (this README)

---

## 🙌 Assumptions

* Each user can have up to 7 profiles
* Subscription plans define device/quality limits
* Real-time sports updates simulated with seed data
* DRM and geo-blocking implemented at middleware level
