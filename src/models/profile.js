const db = require('../config/database');

class ProfileModel {
    static async createProfile({ userId, name, avatar, isKids, ageGroup }) {
        const sql = `
            INSERT INTO profiles (user_id, name, avatar, is_kids, age_group)
            VALUES (?, ?, ?, ?, ?)
        `;
        const result = await db.run(sql, [userId, name, avatar, isKids ? 1 : 0, ageGroup]);
        return result.lastID;
    }

    static async getProfilesByUserId(userId) {
        return await db.query(`
            SELECT id, name, avatar, is_kids as isKids, age_group as ageGroup
            FROM profiles
            WHERE user_id = ?
        `, [userId]);
    }

    static async getProfileById(id, userId) {
        return await db.get(`
            SELECT id, name, avatar, is_kids as isKids, age_group as ageGroup
            FROM profiles
            WHERE id = ? AND user_id = ?
        `, [id, userId]);
    }

    static async updateProfile(id, userId, updates) {
        const fields = [];
        const params = [];
        
        if (updates.name !== undefined) {
            fields.push("name = ?");
            params.push(updates.name);
        }
        if (updates.avatar !== undefined) {
            fields.push("avatar = ?");
            params.push(updates.avatar);
        }
        if (updates.isKids !== undefined) {
            fields.push("is_kids = ?");
            params.push(updates.isKids ? 1 : 0);
        }
        if (updates.ageGroup !== undefined) {
            fields.push("age_group = ?");
            params.push(updates.ageGroup);
        }

        if (fields.length === 0) return false;

        params.push(id, userId);

        const sql = `UPDATE profiles SET ${fields.join(", ")} WHERE id = ? AND user_id = ?`;
        const result = await db.run(sql, params);

        return result.changes > 0;
    }
}

module.exports = ProfileModel;
