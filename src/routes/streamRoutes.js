const express = require('express');
const router = express.Router();
const StreamController = require('../controllers/streamController');
const {authenticateToken} = require('../middleware/auth');

// Streaming Routes
router.get('/:contentId', authenticateToken, StreamController.getStream);
router.post('/heartbeat', authenticateToken, StreamController.updateProgress);

module.exports = router;
