/* ============================================================
 * middleware/notFound.js
 * ------------------------------------------------------------
 * Catches any request that didn't match a route above it.
 * Must be registered AFTER all routes and BEFORE the global
 * error handler in server.js.
 * ============================================================ */

function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

module.exports = notFound;
