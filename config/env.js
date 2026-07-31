/* ============================================================
 * config/env.js
 * ------------------------------------------------------------
 * Loads variables from .env (via dotenv) and re-exports them
 * as a single typed object. Every other file should import
 * config from HERE instead of reading process.env directly —
 * that way there is exactly one place that knows about env
 * variable names, defaults, and parsing.
 * ============================================================ */

require("dotenv").config();

const env = {
  // Railway (and most hosts) inject PORT automatically at runtime —
  // do NOT hardcode a port in production; always defer to process.env.PORT.
  PORT: parseInt(process.env.PORT, 10) || 5000,
  NODE_ENV: process.env.NODE_ENV || "development",
  DB_PATH: process.env.DB_PATH || "./database/messmate.db",

  // CORS_ORIGIN in .env is a comma-separated string, e.g.
  // "http://localhost:5500,http://127.0.0.1:5500"
  // We split it into a clean array of origins here so the rest
  // of the app never has to parse it again.
  CORS_ORIGINS: (process.env.CORS_ORIGIN || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
};

module.exports = env;
