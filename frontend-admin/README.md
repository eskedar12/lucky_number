# Lucky Number Shuffle — Admin Panel

## Setup

```
npm install
npm run dev
```

Runs at `http://localhost:5174` by default (see `vite.config.js`). Points at
the backend via `VITE_API_BASE_URL` in `.env` — make sure the backend is
running first (`http://localhost:5000` by default).

## Signing in

Use the seeded default admin account (created by the backend's
`npm run seed`):

```
admin@luckynumbershuffle.local / ChangeMe123!
```

Change this password in a real deployment — there's no self-service password
change built yet, so for now that means updating `admin_users.password_hash`
directly (hash a new password with bcrypt) until an account-settings screen
exists.

## What's here

- **Dashboard** — total players, active games, entries, revenue, winners
  paid, plus a revenue trend chart across the most recent rooms.
- **Games** — list/filter every room by status (including completed and
  cancelled ones, which the player-facing API deliberately excludes),
  create new rooms (Administrator role only), and cancel a room in progress
  with automatic full refunds to every entrant.
- **Users** — search players, suspend or reactivate an account.
- **Reports** — filter the full wallet transaction ledger by type and date
  range, with a client-side CSV export.

Support Agents can view everything above except room creation/cancellation
and user status changes, which are Administrator-only — enforced both by
hiding the controls here and by the backend's own permission checks, so a
Support Agent can't just call the API directly to bypass the UI.

## Known gaps

- No self-service password change or admin-account management UI yet
  (adding/removing staff accounts) — that has to be done directly in the
  database for now.
- No audit-log viewer yet, even though every mutating action is already being
  logged server-side (`audit_logs` table) — worth adding once there's a real
  need to review history from the UI instead of the database.
- Room "update" (`PUT /admin/games/:id`) exists on the backend but isn't
  wired to a UI yet — only creation and cancellation are exposed, since a
  room can only be edited before it opens for selection (`WAITING` status),
  which is a narrow window in practice.
