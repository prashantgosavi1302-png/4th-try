/* ============================================================
 * controllers/messController.js
 * ------------------------------------------------------------
 * HTTP layer for mess-related endpoints. Responsibilities:
 *   1. Read/validate request input.
 *   2. Call the service layer.
 *   3. Send the JSON response.
 * NEVER touches the database directly — that's the service's job.
 * ============================================================ */

const messService = require("../services/messService");
const validateLocation = require("../utils/validateLocation");

/**
 * GET /api/messes?location=Shirpur
 * Returns an array of messes for the given location.
 * - Missing/blank location -> 400 (handled by validateLocation,
 *   which throws an ApiError caught by asyncHandler -> errorHandler)
 * - No matches -> 200 with an empty array
 * - Match(es) -> 200 with an array of mess objects
 */
async function getMesses(req, res) {
  const location = validateLocation(req.query.location);

  const messes = await messService.getMessesByLocation(location);

  return res.status(200).json(messes);
}

module.exports = {
  getMesses,
};
