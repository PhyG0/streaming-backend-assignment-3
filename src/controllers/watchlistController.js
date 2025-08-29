const WatchlistModel = require('../models/watchlist');

class WatchlistController {
    // POST /api/watchlist/add
    static async add(req, res) {
        try {
            const userId = req.user.userId; // assuming auth middleware sets req.user
            const { contentId } = req.body;

            if (!contentId) {
                return res.status(400).json({ error: 'contentId is required' });
            }

            // check if already in watchlist
            const exists = await WatchlistModel.exists(userId, contentId);
            if (exists) {
                return res.status(400).json({ error: 'Content already in watchlist' });
            }

            await WatchlistModel.add(userId, contentId);
            res.json({ message: 'Added to watchlist successfully' });
        } catch (err) {
            console.error('Error adding to watchlist:', err.message);
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    // GET /api/watchlist
    static async get(req, res) {
        try {
            const userId = req.user.userId;
            const items = await WatchlistModel.getByUser(userId);
            res.json(items);
        } catch (err) {
            console.error('Error fetching watchlist:', err.message);
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    // DELETE /api/watchlist/:contentId
    static async remove(req, res) {
        try {
            const userId = req.user.userId;
            const { contentId } = req.params;

            await WatchlistModel.remove(userId, contentId);
            res.json({ message: 'Removed from watchlist successfully' });
        } catch (err) {
            console.error('Error removing from watchlist:', err.message);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
}

module.exports = WatchlistController;
