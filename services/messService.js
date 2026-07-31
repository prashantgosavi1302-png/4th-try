/* ============================================================
 * services/messService.js
 * ------------------------------------------------------------
 * Business logic layer. Controllers call INTO this file; this
 * file is the only place (besides models/Mess.js) that knows
 * about the database. Keeping this separation means:
 *   - Controllers stay thin (HTTP only).
 *   - Swapping databases only touches models/ + this file.
 *   - Logic here is easy to unit-test without an HTTP server.
 * ============================================================ */

const Mess = require("../models/Mess");

/**
 * Get all messes for a given location, shaped exactly as the
 * frontend expects: { id, photo, name, price, location, rating }.
 * @param {string} location - already validated/trimmed
 * @returns {Promise<Array<Object>>}
 */
async function getMessesByLocation(location) {
  const rows = Mess.findByLocation(location);

  // Defensive mapping: guarantees the response NEVER contains
  // extra fields, even if the model/DB row shape changes later.
  return rows.map((row) => ({
    id: row.id,
    photo: row.photo,
    name: row.name,
    price: row.price,
    location: row.location,
    rating: row.rating,
  }));
}

module.exports = {
  getMessesByLocation,
};
