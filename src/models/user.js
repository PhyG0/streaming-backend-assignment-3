const db = require('../config/database');

class UserModel {
    static async createUser({ name, email, password, phone, country }) {
        const sql = `
            INSERT INTO users (name, email, password, phone, country)
            VALUES (?, ?, ?, ?, ?)
        `;
        const result = await db.run(sql, [name, email, password, phone, country]);
        return result.lastID;
    }

    static async findByEmail(email) {
        return await db.get(`SELECT * FROM users WHERE email = ?`, [email]);
    }

    static async findById(id) {
        return await db.get(`SELECT * FROM users WHERE id = ?`, [id]);
    }

    static async findProfilesByUserId(userId) {
        return await db.query(`
            SELECT id, name, avatar, is_kids as isKids
            FROM profiles
            WHERE user_id = ?
        `, [userId]);
    }

    static async getActiveSubscription(userId) {
        return await db.get(`
            SELECT s.name as subscriptionType, us.expiry_date as subscriptionExpiry
            FROM user_subscriptions us
            JOIN subscriptions s ON s.id = us.subscription_id
            WHERE us.user_id = ?
            ORDER BY us.expiry_date DESC LIMIT 1
        `, [userId]);
    }
}

module.exports = UserModel;
