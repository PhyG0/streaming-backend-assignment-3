const express = require("express");
const router = express.Router();
const subscriptionController = require("../controllers/subscriptionController");
const { authenticateToken } = require("../middleware/auth"); // middleware to add req.user.userId

// Get all plans
router.get("/plans", subscriptionController.getPlans);

// Subscribe user to a plan
router.post("/upgrade", authenticateToken, subscriptionController.subscribe);

// Get current user's subscription
router.get("/me", authenticateToken, subscriptionController.getMySubscription);

module.exports = router;
