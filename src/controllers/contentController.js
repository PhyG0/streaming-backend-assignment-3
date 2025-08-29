const ContentModel = require('../models/content');

class ContentController {
    // GET /api/content/home
    static async getHomeContent(req, res) {
        try {
            const userId = req.user?.userId || null; // optional auth
            const sections = [];

            if (userId) {
                const continueWatching = await ContentModel.getContinueWatching(userId);
                if (continueWatching.length > 0) {
                    sections.push({
                        id: "continue_watching",
                        title: "Continue Watching",
                        content: continueWatching
                    });
                }
            }

            const liveSports = await ContentModel.getLiveSports();
            if (liveSports.length > 0) {
                sections.push({
                    id: "live_sports",
                    title: "Live Sports",
                    content: liveSports
                });
            }

            const trending = await ContentModel.getTrending();
            sections.push({
                id: "trending_now",
                title: "Trending Now",
                content: trending
            });

            res.json({ success: true, sections });
        } catch (err) {
            console.error("Home Content Error:", err);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }

    // GET /api/content/movies
    static async getMovies(req, res) {
        try {
            const { genre, language, year, free, sort } = req.query;
            const movies = await ContentModel.getMovies({ genre, language, year, free, sort });
            res.json({ success: true, movies });
        } catch (err) {
            console.error("Movies Error:", err);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }

    // GET /api/content/shows
    static async getShows(req, res) {
        try {
            const shows = await ContentModel.getShows();
            res.json({ success: true, shows });
        } catch (err) {
            console.error("Shows Error:", err);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }

    // GET /api/content/sports
    static async getSports(req, res) {
        try {
            const { sport, tournament, live } = req.query;
            const sports = await ContentModel.getSports({ sport, tournament, live });
            res.json({ success: true, sports });
        } catch (err) {
            console.error("Sports Error:", err);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }


    static async getContentDetails(req, res){
        try {
            const contentId = req.params.id;
            const content = await ContentModel.getContentDetails(contentId);

            if (!content) {
                return res.status(404).json({ success: false, message: "Content not found" });
            }

            res.json({ success: true, content });
        } catch (err) {
            console.error("Error fetching content details:", err);
            res.status(500).json({ success: false, error: "Internal Server Error" });
        }
    };

    static async getSeasons(req, res){
        try {
            const contentId = req.params.id;
            const seasons = await ContentModel.getSeasons(contentId);

            res.json({ success: true, seasons });
        } catch (err) {
            console.error("Error fetching seasons:", err);
            res.status(500).json({ success: false, error: "Internal Server Error" });
        }
    };

    static async getEpisodes(req, res){
        try {
            const seasonId = req.params.seasonId;
            const episodes = await ContentModel.getEpisodes(seasonId);

            res.json({ success: true, episodes });
        } catch (err) {
            console.error("Error fetching episodes:", err);
            res.status(500).json({ success: false, error: "Internal Server Error" });
        }
    };

}

module.exports = ContentController;
