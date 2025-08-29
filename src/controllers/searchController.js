const db = require('../config/database');

class SearchController {
    // GET /api/search?q=...&type=...&language=...
    static async search(req, res) {
        try {
            const { q = '', type = 'all', language } = req.query;
            const userId = req.user.userId; // since you mentioned req.user.userId

            if (!q.trim()) {
                return res.status(400).json({ success: false, error: 'Query parameter q is required' });
            }

            // Map API "shows" → DB "series"
            let dbType = type;
            if (type === 'shows') dbType = 'series';

            let sql = `
                SELECT DISTINCT c.id, c.title, c.type, c.description, c.thumbnail, c.is_premium
                FROM content c
                LEFT JOIN content_languages cl ON c.id = cl.content_id
                LEFT JOIN languages l ON cl.language_id = l.id
                WHERE c.title LIKE ?
            `;
            const params = [`%${q}%`];

            if (dbType && dbType !== 'all') {
                sql += ` AND c.type = ? `;
                params.push(dbType);
            }

            if (language) {
                sql += ` AND (l.name = ? OR l.name IS NULL) `;
                params.push(language);
            }

            sql += ` ORDER BY c.title ASC`;

            const results = await db.query(sql, params);

            // Group results
            const grouped = {
                movies: results.filter(r => r.type === 'movie'),
                shows: results.filter(r => r.type === 'series'),
                sports: results.filter(r => r.type === 'sports'),
                channels: results.filter(r => r.type === 'channel'),
            };

            // ✅ Log search query into history
            await db.run(
                `INSERT INTO search_history (user_id, query) VALUES (?, ?)`,
                [userId, q]
            );

            res.json({ success: true, results: grouped });
        } catch (err) {
            console.error('Search error:', err.message);
            res.status(500).json({ success: false, error: 'Internal server error' });
        }
    }

    // GET /api/search/trending
    static async trending(req, res) {
        try {
            // Example: we record search queries in a "search_history" table
            // For now, return most frequent terms
            const sql = `
                SELECT query, COUNT(*) as count
                FROM search_history
                GROUP BY query
                ORDER BY count DESC
                LIMIT 10
            `;

            const rows = await db.query(sql);

            res.json({
                success: true,
                trending: rows
            });
        } catch (err) {
            console.error('Trending search error:', err.message);
            res.status(500).json({ success: false, error: 'Internal server error' });
        }
    }
}

module.exports = SearchController;
