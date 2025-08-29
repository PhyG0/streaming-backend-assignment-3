const express = require("express");
const router = express.Router();
const sportsController = require("../controllers/sportsController");

// Live events
router.get("/live", sportsController.getLiveEvents);

// Match scorecard
router.get("/:matchId/scorecard", sportsController.getScorecard);

module.exports = router;
