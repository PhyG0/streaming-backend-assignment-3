const db = require('../config/database');

class ContentModel {
    // ====== HOME CONTENT ======
    static async getContinueWatching(userId) {
        const sql = `
            SELECT c.id, c.title, c.type, c.thumbnail, wh.progress, wh.resume_position, e.duration
            FROM watch_history wh
            JOIN content c ON wh.content_id = c.id
            LEFT JOIN episodes e ON wh.episode_id = e.id
            WHERE wh.user_id = ?
            ORDER BY wh.updated_at DESC
            LIMIT 10
        `;
        return await db.query(sql, [userId]);
    }

    static async getTrending() {
        const sql = `
            SELECT c.id, c.title, c.type, c.thumbnail, c.imdb_rating
            FROM content c
            ORDER BY c.imdb_rating DESC
            LIMIT 10
        `;
        return await db.query(sql);
    }

    static async getLiveSports() {
        const sql = `
            SELECT s.id, c.title, s.sport, s.tournament, s.match_title, s.status, s.score, c.thumbnail
            FROM sports_events s
            JOIN content c ON s.content_id = c.id
            WHERE s.status = 'live'
            LIMIT 10
        `;
        return await db.query(sql);
    }

    // ====== MOVIES ======
    static async getMovies({ genre, language, year, free, sort }) {
        let sql = `
            SELECT DISTINCT c.id, c.title, c.release_date, c.rating, c.imdb_rating,
                   c.thumbnail, c.is_premium, c.is_hotstar_special
            FROM content c
            LEFT JOIN content_genres cg ON c.id = cg.content_id
            LEFT JOIN genres g ON cg.genre_id = g.id
            LEFT JOIN content_languages cl ON c.id = cl.content_id
            LEFT JOIN languages l ON cl.language_id = l.id
            WHERE c.type = 'movie'
        `;
        const params = [];

        if (genre) {
            sql += ` AND g.name = ?`;
            params.push(genre);
        }
        if (language) {
            sql += ` AND l.name = ?`;
            params.push(language);
        }
        if (year) {
            sql += ` AND strftime('%Y', c.release_date) = ?`;
            params.push(String(year));
        }
        if (free === "true") {
            sql += ` AND c.is_premium = 0`;
        }

        if (sort === "popular") {
            sql += ` ORDER BY c.imdb_rating DESC`;
        } else if (sort === "recent") {
            sql += ` ORDER BY c.release_date DESC`;
        } else {
            sql += ` ORDER BY c.id DESC`;
        }

        return await db.query(sql, params);
    }

    // ====== SHOWS ======
    static async getShows() {
        const sql = `
            SELECT c.id, c.title, c.thumbnail, c.rating, c.is_premium
            FROM content c
            WHERE c.type = 'series'
            ORDER BY c.release_date DESC
            LIMIT 20
        `;
        return await db.query(sql);
    }

    // ====== SPORTS ======
    static async getSports({ sport, tournament, live }) {
        let sql = `
            SELECT s.id, s.sport, s.tournament, s.match_title, s.status, s.start_time, s.venue, c.thumbnail
            FROM sports_events s
            JOIN content c ON s.content_id = c.id
            WHERE 1=1
        `;
        const params = [];

        if (sport) {
            sql += ` AND LOWER(s.sport) = ?`;
            params.push(sport.toLowerCase());
        }
        if (tournament) {
            sql += ` AND LOWER(s.tournament) = ?`;
            params.push(tournament.toLowerCase());
        }
        if (live === "true") {
            sql += ` AND s.status = 'live'`;
        }

        sql += ` ORDER BY s.start_time DESC LIMIT 20`;

        return await db.query(sql, params);
    }

    // ====== CONTENT DETAILS ======
    static async getContentDetails(contentId) {
        const content = await db.get(
            `SELECT id, title, type, description, rating, imdb_rating as imdbRating,
                    is_hotstar_special as isHotstarSpecial, thumbnail
             FROM content WHERE id = ?`,
            [contentId]
        );

        if (!content) return null;

        // Genres
        const genres = await db.query(
            `SELECT g.name 
             FROM genres g
             JOIN content_genres cg ON cg.genre_id = g.id
             WHERE cg.content_id = ?`,
            [contentId]
        );
        content.genres = genres.map(g => g.name);

        // Languages
        const languages = await db.query(
            `SELECT l.name, cl.type 
             FROM languages l
             JOIN content_languages cl ON cl.language_id = l.id
             WHERE cl.content_id = ?`,
            [contentId]
        );
        content.languages = {
            audio: languages.filter(l => l.type === 'audio').map(l => l.name),
            subtitles: languages.filter(l => l.type === 'subtitle').map(l => l.name)
        };

        // Seasons count if it's a series
        if (content.type === 'series') {
            const seasons = await db.get(
                `SELECT COUNT(*) as count FROM seasons WHERE content_id = ?`,
                [contentId]
            );
            content.seasons = seasons.count || 0;
        }

        // Cast (we can extend schema later, stub for now)
        content.cast = [
            { name: "Pedro Pascal", role: "Din Djarin", image: "actor_image" }
        ];

        content.trailer = "trailer_url"; // placeholder

        return content;
    }

    static async getSeasons(contentId) {
        const rows = await db.query(
            `SELECT s.id, s.season_number as seasonNumber, s.year, s.description,
                    (SELECT COUNT(*) FROM episodes e WHERE e.season_id = s.id) as episodes
             FROM seasons s
             WHERE s.content_id = ?`,
            [contentId]
        );
        return rows;
    }

    static async getEpisodes(seasonId) {
        const rows = await db.query(
            `SELECT id, episode_number as episodeNumber, title, duration, air_date as airDate
             FROM episodes
             WHERE season_id = ?
             ORDER BY episode_number ASC`,
            [seasonId]
        );
        return rows;
    }

    static async getStream(contentId, episodeId = null) {
        if (episodeId) {
            return db.get(
                `SELECT e.id as episodeId, e.title, e.duration,
                        s.id as seasonId, c.id as contentId, c.title as contentTitle
                 FROM episodes e
                 JOIN seasons s ON e.season_id = s.id
                 JOIN content c ON s.content_id = c.id
                 WHERE c.id = ? AND e.id = ?`,
                [contentId, episodeId]
            );
        } else {
            return db.get(
                `SELECT c.id as contentId, c.title, c.type
                 FROM content c
                 WHERE c.id = ?`,
                [contentId]
            );
        }
    }
    
    static async updateProgress({ userId, contentId, episodeId, currentTime, duration, quality, device }) {
        // Insert or update watch_history
        await db.run(
            `INSERT INTO watch_history (user_id, content_id, episode_id, resume_position, progress, device_id, quality, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
            ON CONFLICT(user_id, content_id, episode_id)
            DO UPDATE SET resume_position = excluded.resume_position,
                        progress = excluded.progress,
                        device_id = excluded.device_id,
                        quality = excluded.quality,
                        updated_at = CURRENT_TIMESTAMP`,
            [
                userId,
                contentId,
                episodeId,
                currentTime,
                duration > 0 ? (currentTime / duration) : 0,
                device?.id || null,
                quality || null
            ]
        );

        return { success: true };
    }

}

module.exports = ContentModel;
