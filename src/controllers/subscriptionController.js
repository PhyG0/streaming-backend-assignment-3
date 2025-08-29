const Subscription = require("../models/subscription");

// GET /api/subscription/plans
async function getPlans(req, res) {
    try {
        const plans = await Subscription.getAllPlans();
        // Parse JSON fields (features, limitations)
        const parsed = plans.map(p => ({
            ...p,
            features: p.features ? JSON.parse(p.features) : [],
            limitations: p.limitations ? JSON.parse(p.limitations) : {}
        }));

        res.json({ success: true, plans: parsed });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Failed to fetch plans" });
    }
}

// POST /api/subscription/subscribe
async function subscribe(req, res) {
    try {
        const userId = req.user.userId; // from auth middleware
        const { subscriptionId, expiryDate } = req.body;

        await Subscription.assignUserSubscription(userId, subscriptionId, expiryDate);

        res.json({ success: true, message: "Subscription activated" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Failed to subscribe" });
    }
}

// GET /api/subscription/me
async function getMySubscription(req, res) {
    try {
        const userId = req.user.userId;
        const subscription = await Subscription.getUserSubscription(userId);

        if (!subscription) {
            return res.json({ success: true, subscription: null });
        }

        res.json({ success: true, subscription });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Failed to fetch subscription" });
    }
}

module.exports = {
    getPlans,
    subscribe,
    getMySubscription
};
