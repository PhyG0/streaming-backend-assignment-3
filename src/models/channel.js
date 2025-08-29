const db = require('../config/database')

const ChannelModel = {
    async getAll() {
        const sql = `
            SELECT c.id, c.name, c.category, c.language, c.stream_url, c.is_premium,
                   e.title as current_title, e.start_time, e.end_time
            FROM channels c
            LEFT JOIN epg e 
                ON c.id = e.channel_id 
               AND datetime('now') BETWEEN e.start_time AND e.end_time
            ORDER BY c.name ASC
        `;
        return db.query(sql);
    },

    async getById(id) {
        const sql = `SELECT * FROM channels WHERE id = ?`;
        const rows = await db.query(sql, [id]);
        return rows[0] || null;
    },

    async getEPG(channelId, date) {
        // If date provided, filter by date, else return today’s
        let sql = `
            SELECT title, start_time, end_time, description
            FROM epg
            WHERE channel_id = ?
            ORDER BY start_time ASC
        `;

        const params = [channelId];

        return db.query(sql, params);
    }
};

module.exports = ChannelModel
