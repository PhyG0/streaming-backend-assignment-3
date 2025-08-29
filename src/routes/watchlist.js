const express = require('express');
const router = express.Router();
const WatchlistController = require('../controllers/WatchlistController');
const { authenticateToken } = require('../middleware/auth');

router.post('/add', authenticateToken, WatchlistController.add);

router.get('/', authenticateToken, WatchlistController.get);

router.delete('/:contentId', authenticateToken, WatchlistController.remove);

module.exports = router;
