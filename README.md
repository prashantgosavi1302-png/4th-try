# MessMate — Homepage Backend

Backend for the MessMate homepage. Its only job: given a `location`, return
mess listings from the database in the exact JSON shape the existing
frontend (`messmate.js`) expects.

No registration, OTP, login, or JWT is included here — that's a separate
backend to be added later.

---

## 1. Folder Structure

```
messmate-backend/
├── server.js                # App entry point — wires everything together
├── package.json
├── .env                     # Real environment values (not committed)
├── .env.example             # Template for .env
├── .gitignore
│
├── config/
│   ├── env.js                # Loads & normalizes process.env into one object
│   └── cors.js                # Builds CORS options from env
│
├── database/
│   ├── schema.sql             # SQL table definition for `messes`
│   ├── connection.js          # Opens the SQLite file, applies schema.sql
│   └── seed.js                # Inserts sample mess rows for local testing
│
├── models/
│   └── Mess.js                 # Only file with raw SQL. Plain query methods.
│
├── services/
│   └── messService.js          # Business logic; calls Mess model; shapes output
│
├── controllers/
│   └── messController.js       # HTTP layer: reads req, calls service, sends res
│
├── routes/
│   ├── index.js                 # Mounts all routers under /api
│   └── messRoutes.js            # GET /api/messes
│
├── middleware/
│   ├── requestLogger.js         # Logs method/path/status/time for every request
│   ├── notFound.js              # 404 handler for unmatched routes
│   └── errorHandler.js          # Global error handler (last middleware)
│
└── utils/
    ├── ApiError.js               # Custom Error class carrying an HTTP status
    ├── asyncHandler.js           # Wraps async route handlers, forwards errors
    └── validateLocation.js       # Validates/trims the `location` query param
```

### Why this shape?
Requests flow in one direction only:

```
route → controller → service → model → database
```

- **Routes** only map an HTTP verb + path to a controller function.
- **Controllers** only read `req`, call a service, and send `res`. No SQL here.
- **Services** hold business logic and decide exactly which fields go back
  to the frontend. This is also where you'd add caching, pagination, etc. later.
- **Models** are the only files that touch the database. Swapping SQLite for
  PostgreSQL/MongoDB/Firebase later means rewriting `models/Mess.js` and
  `database/connection.js` — routes, controllers, and services (and your
  frontend) don't need to change at all.

---

## 2. Purpose of Every File

| File | Purpose |
|---|---|
| `server.js` | Creates the Express app, applies CORS/JSON/logging middleware, mounts `/api` routes, starts the server. |
| `config/env.js` | Single source of truth for environment variables (PORT, DB path, CORS origins). |
| `config/cors.js` | Turns `CORS_ORIGIN` from `.env` into the options object the `cors` package needs. |
| `database/schema.sql` | Defines the `messes` table (id, name, photo, price, location, rating) + an index on `location` for fast filtering at scale. |
| `database/connection.js` | Opens/creates the SQLite `.db` file and runs the schema on every startup. |
| `database/seed.js` | One-off script (`npm run seed`) that inserts sample messes so you have data to test against immediately. |
| `models/Mess.js` | Prepared SQL statement(s) for querying messes by location. |
| `services/messService.js` | Calls the model, then maps rows into the *exact* `{ id, photo, name, price, location, rating }` shape — guarantees no extra fields ever leak to the frontend. |
| `controllers/messController.js` | Validates the location, calls the service, returns JSON with the correct status code. |
| `routes/messRoutes.js` | Defines `GET /api/messes`. |
| `routes/index.js` | Central router — mounts `messRoutes` at `/messes`; future routers (e.g. `authRoutes`) get added here too. |
| `middleware/requestLogger.js` | Logs every incoming request and how long it took. |
| `middleware/notFound.js` | Returns a clean 404 JSON response for unknown routes. |
| `middleware/errorHandler.js` | Catches every error (validation, DB, unexpected) and returns `{ success: false, message }` with the right status code. |
| `utils/ApiError.js` | Lets any layer `throw new ApiError(400, "...")` and have it handled correctly, automatically. |
| `utils/asyncHandler.js` | Removes the need for try/catch in every controller — forwards rejected promises to the error handler. |
| `utils/validateLocation.js` | Rejects missing/blank `location` values before they ever reach the database. |

---

## 3. How to Run Locally

**Requirements:** Node.js 18+ installed.

```bash
# 1. Move into the project folder
cd messmate-backend

# 2. Install dependencies
npm install

# 3. Copy the env template and adjust if needed
cp .env.example .env
# Open .env and make sure CORS_ORIGIN includes whatever URL
# you open your index.html from (e.g. Live Server's
# http://127.0.0.1:5500).

# 4. Seed the database with sample messes
npm run seed

# 5. Start the server
npm start
# or, for auto-restart on file changes:
npm run dev
```

You should see:
```
MessMate backend running on http://localhost:5000
Try: http://localhost:5000/api/messes?location=Shirpur
```

### Connecting your existing frontend
In `messmate.js`, change:
```js
const API_BASE_URL = "https://api.example.com";
```
to:
```js
const API_BASE_URL = "http://localhost:5000/api";
```
That's it — no other frontend changes needed. `MESSES_ENDPOINT` becomes
`http://localhost:5000/api/messes`, which matches this backend exactly.

---

## 4. Testing the API with Postman

1. **Health check**
   `GET http://localhost:5000/health` → `200 { "success": true, "message": "MessMate API is running" }`

2. **Success case**
   `GET http://localhost:5000/api/messes?location=Shirpur`
   → `200` with an array of mess objects (from the seed data).

3. **Different location, no matches**
   `GET http://localhost:5000/api/messes?location=Mumbai`
   → `200 []`

4. **Missing location**
   `GET http://localhost:5000/api/messes`
   → `400 { "success": false, "message": "Location is required" }`

5. **Blank location**
   `GET http://localhost:5000/api/messes?location=%20%20`
   → `400 { "success": false, "message": "Location is required" }`

6. **Unknown route**
   `GET http://localhost:5000/api/unknown`
   → `404 { "success": false, "message": "Route not found: GET /api/unknown" }`

(No Postman auth/headers needed — this endpoint is fully public, as intended.)

---

## 5. Deploying to Railway

Railway will run this exactly the way it runs locally — `npm install` then
`npm start` — with one important catch explained below.

### ⚠️ SQLite + Railway: read this first
Railway's default filesystem is **ephemeral** — it resets on every redeploy
or restart, which would silently wipe your `messes.db` file. You have two
options:

**Option A — Railway Volume (quick, keeps SQLite)**
1. In your Railway project → your service → **Settings → Volumes** → "New Volume".
2. Mount it at, say, `/data`.
3. Set the env var `DB_PATH=/data/messmate.db` (see step 4 below).
4. Now the database file survives redeploys.

**Option B — Switch to Railway's Postgres plugin (more robust, recommended for production)**
This requires rewriting `database/connection.js` and `models/Mess.js` to use
`pg` instead of `better-sqlite3`. Everything else (routes, controllers,
services, response shape) stays identical — just say the word and I'll do
this swap for you.

For now, both this repo and its instructions below assume **Option A**
(SQLite + Volume), since it needs zero code changes.

### Deploy steps
1. Push this project to a GitHub repo (Railway deploys from GitHub, or via
   the Railway CLI with `railway up`).
2. In Railway: **New Project → Deploy from GitHub repo** → select this repo.
3. Railway auto-detects Node.js via Nixpacks and runs `npm install` then
   `npm start` (see `railway.json`). No changes needed there.
4. Go to your service → **Variables** and add:
   | Variable | Value |
   |---|---|
   | `NODE_ENV` | `production` |
   | `DB_PATH` | `/data/messmate.db` (must match your volume's mount path from Option A) |
   | `CORS_ORIGIN` | the exact URL(s) your deployed frontend runs on, comma-separated (e.g. `https://your-frontend.vercel.app`) |

   Do **not** set `PORT` — Railway injects it automatically, and `server.js`
   already reads `process.env.PORT` first.
5. After the first deploy, open the Railway service's **Shell** tab (or use
   `railway run npm run seed`) and run:
   ```
   npm run seed
   ```
   to populate the volume-backed database with sample data. On future
   deploys the data persists, so you won't need to reseed unless you want to.
6. Railway will give you a public URL like `https://messmate-backend-production.up.railway.app`.
   Test it:
   ```
   https://messmate-backend-production.up.railway.app/api/messes?location=Shirpur
   ```
7. Update your frontend's `messmate.js`:
   ```js
   const API_BASE_URL = "https://messmate-backend-production.up.railway.app/api";
   ```

### Common Railway gotchas
- **CORS errors in the browser console** → the deployed frontend's exact
  origin isn't in `CORS_ORIGIN`. Copy the origin exactly as shown in the
  browser address bar (including `https://`, no trailing slash) into the
  `CORS_ORIGIN` variable and redeploy.
- **Empty array on every request after a redeploy** → you're on Option A
  without a volume attached (or `DB_PATH` doesn't point inside it), so the
  database reset. Attach a volume and reseed.
- **App crashes on boot with a native module error** → `better-sqlite3`
  needs to be rebuilt for Railway's Linux environment; this happens
  automatically during `npm install` on Railway (Nixpacks builds native
  deps), but if you ever `git commit` a local `node_modules` folder from
  macOS/Windows, delete it first — never commit `node_modules`.

---

## 6. Where the Registration Backend Will Connect

This project is deliberately structured so a second feature (registration /
OTP / login / JWT) slots in cleanly without touching what's here:

- Add new files: `routes/authRoutes.js`, `controllers/authController.js`,
  `services/authService.js`, `models/User.js`.
- Mount it in `routes/index.js` next to messes:
  ```js
  router.use("/auth", require("./authRoutes"));
  ```
- Add any new env vars (e.g. `JWT_SECRET`, `OTP_PROVIDER_KEY`) to
  `config/env.js` and `.env.example`.
- If registration needs its own tables (e.g. `users`, `mess_owners`), add
  them to `database/schema.sql` — `database/connection.js` already re-runs
  the schema on every startup, so new tables appear automatically.

The `/api/messes` endpoint and its data will be completely unaffected.
