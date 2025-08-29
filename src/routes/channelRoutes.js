const express = require("express")
const ChannelController = require('../controllers/channelController')

const router = express.Router();

// GET /api/channels
router.get("/", ChannelController.getChannels);

// GET /api/channels/:id/epg
router.get("/:id/epg", ChannelController.getEPG);

module.exports = router;