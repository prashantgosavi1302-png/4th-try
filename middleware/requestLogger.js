/* ============================================================
 * middleware/requestLogger.js
 * ------------------------------------------------------------
 * Lightweight request logger — no external dependency needed.
 * Logs method, path, status code, and response time for every
 * request. Swap for morgan/winston later if you want more.
 * ============================================================ */

function requestLogger(req, res, next) {
  const start = Date.now();

  res.on("finish", () => {
    const durationMs = Date.now() - start;
    const timestamp = new Date().toISOString();
    console.log(
      `[${timestamp}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${durationMs}ms)`
    );
  });

  next();
}

module.exports = requestLogger;
