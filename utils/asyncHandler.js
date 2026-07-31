/* ============================================================
 * utils/asyncHandler.js
 * ------------------------------------------------------------
 * Wraps an async Express route/controller function so any
 * rejected promise (thrown error) is automatically forwarded
 * to next(err) — meaning it reaches our global error handler
 * instead of crashing the process or hanging the request.
 *
 * Usage:
 *   router.get("/messes", asyncHandler(messController.getMesses));
 * ============================================================ */

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
