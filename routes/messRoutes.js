/* ============================================================
 * routes/messRoutes.js
 * ------------------------------------------------------------
 * Defines all routes under /api/messes. Wraps the controller in
 * asyncHandler so any thrown/rejected error is forwarded to the
 * global error handler automatically.
 * ============================================================ */

const express = require("express");
const messController = require("../controllers/messController");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

// GET /api/messes?location=Shirpur
router.get("/", asyncHandler(messController.getMesses));

module.exports = router;
