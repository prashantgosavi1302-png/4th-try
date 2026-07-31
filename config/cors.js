/* ============================================================
 * config/cors.js
 * ------------------------------------------------------------
 * Builds the CORS options object used by the `cors` middleware
 * in server.js. Allowed origins come from CORS_ORIGIN in .env,
 * so you can add/remove frontend URLs without touching code.
 * ============================================================ */

const env = require("./env");

const corsOptions = {
  origin(origin, callback) {
    // Allow tools with no origin header (Postman, curl, server-to-server).
    if (!origin) return callback(null, true);

    if (env.CORS_ORIGINS.length === 0 || env.CORS_ORIGINS.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  methods: ["GET", "OPTIONS"],
  optionsSuccessStatus: 200,
};

module.exports = corsOptions;
