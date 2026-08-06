# Lucky Number Shuffle — Backend

## Overview

This is the backend API for Lucky Number Shuffle. It provides user authentication, game management, wallet operations, announcements, and admin/admin panel endpoints.

## Setup

1. Install dependencies:

```bash
cd backend
npm install
```

2. Create a local `.env` file based on the app's expected variables.

3. Start the backend:

```bash
npm run dev
```

The server runs on `http://localhost:5000` by default.

## Environment variables

The backend reads configuration from `backend/src/config/env.js` and expects:

- `PORT` (default `5000`)
- `NODE_ENV` (default `development`)
- `DB_HOST` (default `127.0.0.1`)
- `DB_PORT` (default `3306`)
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `ADMIN_JWT_EXPIRES_IN`
- `CLIENT_URL` (default `http://localhost:5173`)
- `CLIENT_URLS` (comma-separated origins)
- `API_BASE_URL` (default `http://localhost:5000/api`)
- `TELEGRAM_BOT_TOKEN`
- `SOCKET_URL` (default `http://localhost:5000`)

## Key scripts

- `npm start` — run the server normally
- `npm run dev` — run the server with `nodemon`
- `npm run migrate` — run Sequelize migrations
- `npm run migrate:undo` — undo the last migration
- `npm run db:reset` — drop and recreate the database
- `npm run seed` — run seeders
- `npm test` — run tests

## Database

The backend uses Sequelize with MySQL. In development, the server syncs models automatically with `sequelize.sync({ alter: true })`, which is helpful for local setup.

### Important tables

- `users`
- `games`
- `game_cards`
- `game_selections`
- `wallets`
- `wallet_transactions`
- `announcements`
- `admin_users`
- `audit_logs`

## Admin seed account

A seeded admin account is created by `npm run seed`:

- Email: `admin@luckynumbershuffle.local`
- Password: `ChangeMe123!`

This account is Administrator-level.

## API structure

### Public/user-facing routes

- `POST /api/auth/telegram` — Telegram login
- `POST /api/auth/dev-login` — dev login in non-production
- `POST /api/auth/refresh` — refresh user JWT
- `GET /api/games` — list games
- `GET /api/games/:id` — get single game
- `POST /api/games/:id/select` — select a card
- `GET /api/games/:id/result` — get game result
- `GET /api/wallet` — get wallet balance
- `GET /api/wallet/transactions` — get wallet transactions
- `GET /api/announcements` — list announcements
- `GET /api/users/me` — get current user profile
- `PATCH /api/users/me` — update profile
- `GET /api/users/me/history` — user history

### Admin routes

- `POST /api/admin/login` — admin authentication
- `GET /api/admin/dashboard` — admin dashboard data
- `GET /api/admin/users` — list users
- `PUT /api/admin/users/:id/status` — update user status
- `PUT /api/admin/users/:id/verification` — update user verification
- `GET /api/admin/games` — list admin games
- `POST /api/admin/games` — create game
- `PUT /api/admin/games/:id` — update game
- `POST /api/admin/games/:id/cancel` — cancel game
- `GET /api/admin/announcements` — list announcements
- `POST /api/admin/announcements` — create announcement
- `PUT /api/admin/announcements/:id` — update announcement
- `DELETE /api/admin/announcements/:id` — delete announcement
- `GET /api/admin/reports/transactions` — export transactions

## Authentication

- Player routes use JWT tokens stored in the mini app at `lns_token`.
- Admin routes use JWT tokens stored in the admin panel at `lns_admin_token`.
- The auth middleware rejects invalid or missing tokens with `401 Unauthorized`.

## Notes

- In development, the backend uses CORS to allow origins configured in `CLIENT_URLS`.
- The backend also starts a socket server for game events.
- For production, run migrations explicitly rather than relying on automatic sync.
