const express = require('express');
const ContentController = require('../controllers/contentController');
const {authenticateToken} = require('../middleware/auth');

const router = express.Router();

router.get('/home', authenticateToken, ContentController.getHomeContent); // needs auth for Continue Watching
router.get('/movies', ContentController.getMovies);
router.get('/shows', ContentController.getShows);
router.get('/sports', ContentController.getSports);
router.get('/:id', ContentController.getContentDetails);
router.get('/:id/seasons', ContentController.getSeasons);
router.get('/season/:seasonId/episodes', ContentController.getEpisodes);


module.exports = router;
