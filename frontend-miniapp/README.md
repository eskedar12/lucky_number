# Lucky Number Shuffle — Mini App

## Overview

This is the player-facing mini app for Lucky Number Shuffle. It runs in the browser during development and is designed to be opened inside the Telegram Web App in production.

## Setup

1. Install dependencies:

```bash
cd frontend-miniapp
npm install
```

2. Create or confirm `.env` contains the backend URL:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

3. Run the mini app:

```bash
npm run dev
```

This starts the app on Vite's default port (usually `http://localhost:5173`).

## Auth flow

- In production, the app authenticates with Telegram Web App init data.
- In development, `src/App.jsx` falls back to `POST /api/auth/dev-login` and stores the JWT in `localStorage` under `lns_token`.
- The API client adds `Authorization: Bearer <token>` to protected requests.

## Key scripts

- `npm run dev` — start the development server
- `npm run build` — build a production bundle
- `npm run preview` — preview the production build

## API client

The app uses `frontend-miniapp/src/services/api.js` to call backend endpoints:

- `authApi.loginWithTelegram` — Telegram login
- `authDevApi.devLogin` — dev login in local mode
- `gameApi.listGames`, `gameApi.getGame`, `gameApi.selectCard`, `gameApi.getResult`
- `walletApi.getBalance`, `walletApi.getTransactions`, `walletApi.deposit`, `walletApi.withdraw`
- `userApi.getProfile`, `userApi.updateProfile`, `userApi.getHistory`, `userApi.listAnnouncements`
- `notificationApi.list`, `notificationApi.markRead`

## Store

Redux Toolkit manages state in:

- `src/store/slices/authSlice.js`
- `src/store/slices/gameSlice.js`
- `src/store/slices/walletSlice.js`

## Important pages

- `/` — home with announcements and active games
- `/games` — active game list
- `/games/:id` — game room
- `/games/:id/result` — game result page
- `/wallet` — wallet balance
- `/wallet/transactions` — transaction history
- `/profile` — user profile and settings

## Development notes

- If the mini app loads before authentication completes, the app now waits for auth status before rendering protected pages.
- Dev login is only allowed when `import.meta.env.DEV` is true.
- The app uses `lns_token` in localStorage for JWT auth.
- Socket connections use the same token via `frontend-miniapp/src/services/socket.js`.

## Troubleshooting

- `401 Unauthorized` means the token is missing, invalid, or expired.
- Ensure the backend is running on `http://localhost:5000` and `VITE_API_BASE_URL` is correct.
- If you run the app in a plain browser, use the dev login fallback.
