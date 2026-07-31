/* ============================================================
 * utils/validateLocation.js
 * ------------------------------------------------------------
 * Small, focused validator for the `location` query param used
 * by GET /api/messes. Kept separate from the controller so the
 * validation rule can be unit-tested or reused elsewhere.
 * ============================================================ */

const ApiError = require("./ApiError");

/**
 * Validate and normalize a raw location value.
 * - Must be present.
 * - Must not be empty/whitespace-only after trimming.
 * @param {*} rawLocation - value straight from req.query.location
 * @returns {string} trimmed, validated location
 * @throws {ApiError} 400 if invalid
 */
function validateLocation(rawLocation) {
  if (typeof rawLocation !== "string") {
    throw new ApiError(400, "Location is required");
  }

  const location = rawLocation.trim();

  if (location.length === 0) {
    throw new ApiError(400, "Location is required");
  }

  return location;
}

module.exports = validateLocation;
