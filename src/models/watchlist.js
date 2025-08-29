const db = require('../config/database'); 

class WatchlistModel {
    // Add item to watchlist
    static async add(userId, contentId) {
        const sql = `
            INSERT INTO watchlist (user_id, content_id) 
            VALUES (?, ?)
        `;
        return db.run(sql, [userId, contentId]);
    }

    // Get user watchlist with content details
    static async getByUser(userId) {
        const sql = `
            SELECT w.id, w.added_at, c.id as content_id, c.title, c.type, c.thumbnail, c.is_premium
            FROM watchlist w
            JOIN content c ON w.content_id = c.id
            WHERE w.user_id = ?
            ORDER BY w.added_at DESC
        `;
        return db.query(sql, [userId]);
    }

    // Remove item from watchlist
    static async remove(userId, contentId) {
        const sql = `
            DELETE FROM watchlist 
            WHERE user_id = ? AND content_id = ?
        `;
        return db.run(sql, [userId, contentId]);
    }

    // Check if already exists
    static async exists(userId, contentId) {
        const sql = `
            SELECT 1 FROM watchlist 
            WHERE user_id = ? AND content_id = ?
            LIMIT 1
        `;
        return db.get(sql, [userId, contentId]);
    }
}

module.exports = WatchlistModel;
