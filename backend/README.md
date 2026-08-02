# Lucky Number Shuffle — Backend

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in real values (DB credentials, JWT secret, Telegram bot token).

3. Create the database (MySQL 8.x):
   ```
   CREATE DATABASE lucky_number_shuffle;
   ```

4. Run migrations to create all tables:
   ```
   npm run migrate
   ```

5. Seed a default admin account:
   ```
   npm run seed
   ```
   Default login: `admin@luckynumbershuffle.local` / `ChangeMe123!` — **change this password immediately**, it's only for first login.

6. Start the server:
   ```
   npm run dev
   ```

Server runs on `http://localhost:5000`, health check at `GET /health`.

## What's implemented

- Telegram WebApp initData verification (HMAC-SHA256) — FR-AUTH-01 to 05
- JWT sessions for players and separately for admin/support staff
- Full game lifecycle: WAITING → RUNNING → SHUFFLING → COMPLETED / CANCELLED,
  driven automatically by `services/gameEngine.service.js` (polls every second)
- Provably-fair draw: server seed + hash published at room creation, HMAC-SHA256
  combined-seed draw at shuffle time, seed revealed post-draw for independent
  verification (`utils/random.js`)
- Atomic card selection + entry-fee deduction with row-level locking to prevent
  double-spend or double-sell (`services/game.service.js`)
- Wallet ledger: deposits (pending until provider confirms), withdrawals,
  entry fees, winnings, bonuses, refunds — all as immutable transactions
- Zero-winner fallback: full refund to all entrants for that round
- Admin panel API: room creation/config, cancellation with refunds, user
  suspension, dashboard metrics, transaction report export, audit logging
- Socket.IO events matching SRS Section 12 exactly

## Known gaps / things to do before production

- **Payment provider integration is not implemented** — deposits/withdrawals
  create ledger entries but nothing actually moves money. Per the SRS
  (Section 2.6) this is intentionally out of scope and needs a separate
  integration.
- **No automated tests yet** (`tests/` is empty) — the game engine, draw
  fairness, and wallet atomicity all deserve test coverage before real money
  is involved.
- **`sequelize.sync()` in server.js is dev-only.** In staging/production,
  always use `npm run migrate` — never let sync() alter a live schema.
- **Rate limiting is in-memory** (`express-rate-limit` default store) — swap
  for a Redis store before running multiple server instances (Section 7.2).
- **Socket.IO has no adapter for horizontal scaling** — add the Redis adapter
  when you deploy more than one Node instance (Section 7.2).
