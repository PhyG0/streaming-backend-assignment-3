const db = require("../config//database"); // your sqlite wrapper

// Get all subscription plans
async function getAllPlans() {
    return db.query("SELECT * FROM subscriptions");
}

// Get plan by ID
async function getPlanById(id) {
    return db.query("SELECT * FROM subscriptions WHERE id = ?", [id]);
}

// Assign a subscription to a user
async function assignUserSubscription(userId, subscriptionId, expiryDate) {
    const sql = `
        INSERT INTO user_subscriptions (user_id, subscription_id, expiry_date)
        VALUES (?, ?, ?)
    `;
    return db.run(sql, [userId, subscriptionId, expiryDate]);
}

// Get a user's current subscription
async function getUserSubscription(userId) {
    const sql = `
        SELECT us.id, us.expiry_date, s.name, s.price, s.duration, s.features, s.limitations
        FROM user_subscriptions us
        JOIN subscriptions s ON us.subscription_id = s.id
        WHERE us.user_id = ?
        ORDER BY us.id DESC
        LIMIT 1
    `;
    return db.get(sql, [userId]);
}

module.exports = {
    getAllPlans,
    getPlanById,
    assignUserSubscription,
    getUserSubscription
};
