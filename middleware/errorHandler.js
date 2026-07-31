/* ============================================================
 * middleware/errorHandler.js
 * ------------------------------------------------------------
 * Express's global error handler (4-arg signature required).
 * Every thrown error, whether an ApiError (known, expected) or
 * an unexpected exception, ends up here and is turned into the
 * consistent { success, message } JSON shape the frontend can
 * rely on.
 *
 * Must be the LAST middleware registered in server.js.
 * ============================================================ */

const env = require("../config/env");

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode && err.statusCode >= 400 ? err.statusCode : 500;

  // Log full error server-side for debugging; never leak stack
  // traces to the client, especially in production.
  console.error(`[ERROR] ${req.method} ${req.originalUrl} ->`, err);

  const message =
    statusCode === 500 && env.NODE_ENV === "production"
      ? "Internal Server Error"
      : err.message || "Internal Server Error";

  res.status(statusCode).json({
    success: false,
    message,
  });
}

module.exports = errorHandler;
