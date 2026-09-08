const express = require("express");

const router = express.Router();

const {
  trackOpen,
  trackClick,
} = require("../controllers/tracking.controller");

// Open tracking
router.get("/open/:trackingId", trackOpen);

// Click tracking
router.get("/click/:trackingId", trackClick);

module.exports = router;