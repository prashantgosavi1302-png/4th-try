/* ============================================================
 * models/Mess.js
 * ------------------------------------------------------------
 * The Mess "model" — the only file that writes raw SQL. It
 * exposes plain query methods; it does NOT know about Express,
 * req/res, or HTTP at all. The service layer calls these
 * methods, never raw SQL directly.
 *
 * Fields (match the frontend contract exactly):
 *   id, name, photo, price, location, rating
 * ============================================================ */

const db = require("../database/connection");

// Reused prepared statement — better-sqlite3 recommends preparing
// once and executing many times for best performance at scale.
const findByLocationStmt = db.prepare(`
  SELECT id, name, photo, price, location, rating
  FROM messes
  WHERE LOWER(location) = LOWER(?)
  ORDER BY rating DESC
`);

const Mess = {
  /**
   * Find all messes in a given location (case-insensitive exact match).
   * @param {string} location
   * @returns {Array<Object>} rows shaped exactly like the frontend expects
   */
  findByLocation(location) {
    return findByLocationStmt.all(location);
  },
};

module.exports = Mess;
