const express = require('express');
const ProfileController = require('../controllers/profileController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticateToken, ProfileController.createProfile);
router.get('/', authenticateToken, ProfileController.getProfiles);
router.get('/:id/select', authenticateToken, ProfileController.selectProfile);
router.put('/:id/settings', authenticateToken, ProfileController.updateProfileSettings);

module.exports = router;
