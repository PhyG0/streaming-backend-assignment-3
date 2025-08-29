const express = require('express');
const router = express.Router();
const SearchController = require('../controllers/searchController');
const { authenticateToken } = require('../middleware/auth');

// search content
router.get('/', authenticateToken, SearchController.search);

// trending searches
router.get('/trending', authenticateToken, SearchController.trending);

module.exports = router;
