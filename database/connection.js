/* ============================================================
 * database/connection.js
 * ------------------------------------------------------------
 * Opens (or creates) the SQLite database file and applies
 * schema.sql on startup. Exports a single shared connection
 * so the whole app reuses one instance instead of opening a
 * new file handle per request.
 *
 * SWAPPING DATABASES LATER:
 * This file is the ONLY place that knows we're using SQLite.
 * The rest of the app talks to the "Mess" model / service layer,
 * not to this connection directly. To move to PostgreSQL, MySQL,
 * MongoDB, etc., you would rewrite this file (and models/Mess.js)
 * to use the new driver — controllers, routes, and the frontend
 * contract stay untouched.
 * ============================================================ */

const path = require("path");
const fs = require("fs");
const Database = require("better-sqlite3");
const env = require("../config/env");

const dbPath = path.resolve(__dirname, "..", env.DB_PATH);
const schemaPath = path.join(__dirname, "schema.sql");

// Ensure the folder that will hold the .db file exists.
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new Database(dbPath);

// Apply schema every startup — CREATE TABLE IF NOT EXISTS is
// idempotent, so this is safe to run every time the server boots.
const schema = fs.readFileSync(schemaPath, "utf8");
db.exec(schema);

module.exports = db;
