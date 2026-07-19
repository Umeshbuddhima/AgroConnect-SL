# AgroConnect SL 🌾

A digital marketplace and advisory platform connecting Sri Lankan farmers directly with buyers — cutting out middlemen, enabling fair-price bidding, and providing weather and agricultural advisory tools.

> Final Year Project — full-stack MERN application.

## Features

- 👨‍🌾 **Role-based accounts** — Farmer, Buyer, and Admin dashboards
- 🛒 **Marketplace** — list, browse, and buy agricultural produce
- 💰 **Bidding** — buyers bid on farmer produce for fair pricing
- 🤖 **Farmer advisory bot** — in-app agricultural guidance
- 🌦️ **Weather banner** — live weather info for farmers
- 📰 **News & announcements** — agricultural news blog
- 🌐 **Multi-language** — Sinhala / English support
- 🔐 **JWT authentication** — secure login & registration

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express |
| Database | MongoDB (Mongoose) |
| Auth | JWT, bcrypt |
| Realtime | Socket.IO |

## Project Structure

```
AgroConnect-SL/
├── client/    # React + Vite frontend
└── server/    # Node/Express + MongoDB backend
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account (or local MongoDB)

### Backend setup
```bash
cd server
npm install
cp .env.example .env     # then fill in your own values
npm run dev
```

### Frontend setup
```bash
cd client
npm install
npm run dev
```

The frontend runs on Vite's dev server; the backend runs on `http://localhost:5001`.

## Environment Variables

See [`server/.env.example`](server/.env.example). Never commit your real `.env` file.

## Author

**Umesh Buddhima** — [@Umeshbuddhima](https://github.com/Umeshbuddhima)
