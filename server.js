/* ============================================================
 * server.js
 * ------------------------------------------------------------
 * Application entry point. Responsibilities:
 *   1. Create the Express app.
 *   2. Apply global middleware (CORS, JSON parsing, logging).
 *   3. Mount API routes under /api.
 *   4. Apply 404 + global error handler (must be LAST).
 *   5. Start listening on PORT.
 *
 * Run with:
 *   npm start        (production)
 *   npm run dev       (auto-restart on file changes)
 * ============================================================ */

const express = require("express");
const cors = require("cors");

const env = require("./config/env");
const corsOptions = require("./config/cors");
const requestLogger = require("./middleware/requestLogger");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const apiRoutes = require("./routes");

const app = express();

/* ---------- Global middleware ---------- */
app.use(cors(corsOptions));
app.use(express.json());
app.use(requestLogger);

/* ---------- Health check ---------- */
// Handy for uptime checks / confirming the server is alive.
app.get("/health", (req, res) => {
  res.status(200).json({ success: true, message: "MessMate API is running" });
});

/* ---------- API routes ---------- */
// Everything lives under /api, e.g. GET /api/messes
app.use("/api", apiRoutes);

/* ---------- 404 + error handling (order matters: LAST) ---------- */
app.use(notFound);
app.use(errorHandler);

/* ---------- Start server ---------- */
app.listen(env.PORT, () => {
  console.log(`MessMate backend running on http://localhost:${env.PORT}`);
  console.log(`Try: http://localhost:${env.PORT}/api/messes?location=Shirpur`);
});
