/* ============================================================
 * routes/index.js
 * ------------------------------------------------------------
 * Central router. Mounts every feature router under /api.
 * When the registration/login backend is built later, its
 * router gets added here too, e.g.:
 *   router.use("/auth", require("./authRoutes"));
 * ============================================================ */

const express = require("express");
const messRoutes = require("./messRoutes");

const router = express.Router();

router.use("/messes", messRoutes);

module.exports = router;
