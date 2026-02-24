# StreamVault - OTT Streaming Platform

A production-ready OTT streaming platform (Netflix/Hotstar-style) built with the MERN stack. Features user authentication, multiple profiles, video streaming, Stripe payments, and an admin dashboard.

---

## 🛠 Tech Stack

| Layer | Technologies |
|-------|--------------|
| **Frontend** | React (Vite), Tailwind CSS, Framer Motion, React Router, Axios |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose) |
| **Auth** | JWT, Bcrypt.js |
| **Storage** | Cloudinary (optional), Multer |
| **Payments** | Stripe |
| **Deployment** | Vercel (Frontend), Render (Backend), MongoDB Atlas |

---

## 📁 Project Structure

```
newproject/
├── frontend/                 # React Vite app
│   ├── src/
│   │   ├── components/       # Navbar, MovieCard, Carousel, Footer, Loader
│   │   ├── context/          # AuthContext, ProfileContext
│   │   ├── pages/            # Home, Login, Register, Profiles, etc.
│   │   ├── services/         # API client
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── backend/
│   ├── models/               # User, Profile, Movie, WatchHistory, Subscription
│   ├── routes/               # auth, movie, profile, payment, admin
│   ├── controllers/
│   ├── middleware/           # auth, admin, upload
│   ├── scripts/seedData.js   # Sample data seeder
│   ├── server.js
│   └── package.json
└── README.md
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Stripe account (for payments)

### 1. Clone & Install

```bash
cd newproject
```

**Backend:**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI, JWT secret, Stripe keys
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Environment Variables

**Backend `.env`:**
```env
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ott_platform
JWT_SECRET=your_super_secret_key_min_32_chars
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173

# Cloudinary (optional)
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Stripe
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
STRIPE_BASIC_PRICE_ID=price_xxx
STRIPE_STANDARD_PRICE_ID=price_xxx
STRIPE_PREMIUM_PRICE_ID=price_xxx
```

**Frontend** (optional - uses proxy by default):
Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

**Seed sample data (optional):**
```bash
cd backend
node scripts/seedData.js
```

### 4. Test Accounts (after seeding)
- **Admin:** admin@ott.com / admin123  
- **User:** user@test.com / user123  

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/signup | Register user |
| POST | /api/auth/login | Login |
| POST | /api/auth/logout | Logout |
| GET | /api/auth/me | Get current user (protected) |

### Movies
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/movies | List movies (query: genre, year, type) |
| GET | /api/movies/:id | Get movie by ID |
| GET | /api/movies/search | Search (query: q, genre, year, rating) |
| GET | /api/movies/trending | Trending movies |
| GET | /api/movies/new-releases | New releases |
| GET | /api/movies/genre/:genre | By genre |
| GET | /api/movies/continue-watching/:profileId | Continue watching (protected) |
| PUT | /api/movies/progress/:profileId/:movieId | Update watch progress (protected) |

### Profiles
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/profiles | List user profiles (protected) |
| POST | /api/profiles | Create profile (protected) |
| PUT | /api/profiles/:id | Update profile (protected) |
| DELETE | /api/profiles/:id | Delete profile (protected) |
| GET | /api/profiles/:profileId/watchlist | Get watchlist (protected) |
| POST | /api/profiles/:profileId/watchlist/:movieId | Toggle watchlist (protected) |
| POST | /api/profiles/:profileId/rate/:movieId | Like/dislike (protected) |

### Payments
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/payments/create-checkout-session | Create Stripe checkout (protected) |
| POST | /api/payments/customer-portal | Stripe customer portal (protected) |
| GET | /api/payments/subscription-status | Get subscription (protected) |
| POST | /api/payments/webhook | Stripe webhook (raw body) |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/admin/dashboard | Dashboard stats (admin) |
| GET | /api/admin/users | List users (admin) |
| PUT | /api/admin/users/:id/block | Block/unblock (admin) |
| POST | /api/admin/movies | Add movie (admin, multipart) |
| PUT | /api/admin/movies/:id | Update movie (admin) |
| DELETE | /api/admin/movies/:id | Delete movie (admin) |

---

## 💳 Stripe Setup

1. Create a [Stripe account](https://stripe.com)
2. Create 3 Products with monthly prices (Basic $9.99, Standard $14.99, Premium $19.99)
3. Copy Price IDs to `.env` as `STRIPE_BASIC_PRICE_ID`, etc.
4. For webhooks (production):
   - Stripe Dashboard → Webhooks → Add endpoint: `https://your-backend.onrender.com/api/payments/webhook`
   - Events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`
   - Copy webhook secret to `STRIPE_WEBHOOK_SECRET`

---

## 🌐 Deployment

### Frontend (Vercel)
1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Root directory: `frontend`
4. Build command: `npm run build`
5. Output: `dist`
6. Env: `VITE_API_URL=https://your-backend.onrender.com/api`

### Backend (Render)
1. New Web Service
2. Connect repo, root: `backend`
3. Build: `npm install`
4. Start: `npm start`
5. Env vars: All from `.env.example` + set `FRONTEND_URL` to your Vercel URL

### MongoDB Atlas
1. Create cluster at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create database user, whitelist IP (or 0.0.0.0/0 for Render)
3. Get connection string → `MONGODB_URI`

---

## ✨ Features

- ✅ JWT auth, bcrypt, protected routes
- ✅ Multiple profiles (Netflix-style)
- ✅ Kids profile (restricted content)
- ✅ Hero banner, trending, new releases, genre carousels
- ✅ Continue watching with progress
- ✅ Movie/series details, trailer modal
- ✅ Custom video player (play, pause, seek, volume, fullscreen)
- ✅ Watchlist, like/dislike
- ✅ Search & filter (genre, year, rating)
- ✅ Stripe subscriptions (Basic, Standard, Premium)
- ✅ Admin dashboard (analytics, users, movies)
- ✅ Dark theme, Framer Motion, responsive

---

## 📝 Future Upgrades

- [ ] Video CDN integration (e.g., Mux, Bunny)
- [ ] Recommendations based on watch history
- [ ] 4K / HDR support
- [ ] Download for offline viewing
- [ ] Social features (shared watchlists)
- [ ] Multi-language subtitles
- [ ] Parental controls (PIN)
- [ ] Analytics dashboard (view counts, retention)

---

## 📄 License

MIT
