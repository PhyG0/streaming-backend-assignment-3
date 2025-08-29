const ContentModel = require('../models/content');
const db = require("../config/database");

class StreamController {
    static async getStream(req, res) {
        try {
            const { contentId } = req.params;
            const { episode, quality = "auto", language = "English" } = req.query;

            const streamData = await ContentModel.getStream(contentId, episode);

            if (!streamData) {
                return res.status(404).json({ success: false, message: "Content not found" });
            }

            // Build response exactly like spec
            return res.json({
                success: true,
                stream: {
                    videoUrl: `https://stream.hotstar.com/${contentId}${episode ? `/ep${episode}` : ""}/${quality}`,
                    quality: quality === "auto" ? "1080p" : quality,
                    audioTracks: [
                        { language: "English", url: `https://stream.hotstar.com/${contentId}/audio_en.m3u8` },
                        { language: "Hindi", url: `https://stream.hotstar.com/${contentId}/audio_hi.m3u8` }
                    ],
                    subtitles: [
                        { language: "English", url: `https://stream.hotstar.com/${contentId}/sub_en.vtt` }
                    ],
                    drmToken: "drm_token_here",
                    duration: streamData.duration || 9120 // <-- default 2.5 hrs
                }
            });
        } catch (err) {
            console.error("Error fetching stream:", err);
            return res.status(500).json({ success: false, message: "Error fetching stream" });
        }
    }

    static async updateProgress(req, res) {
        try {
            const { contentId, episodeId, currentTime, duration, quality, device } = req.body;
            const userId = req.user.userId;

            const progress = Math.round((currentTime / duration) * 100);

            const sql = `
                INSERT INTO watch_history (user_id, content_id, episode_id, progress, resume_position, device, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
            `;

            await db.run(sql, [
                userId,
                contentId,
                episodeId,
                progress,
                currentTime,
                device?.type || "web"
            ]);

            return res.json({ success: true, message: "Progress updated" });
        } catch (err) {
            console.error("Error updating heartbeat:", err);
            return res.status(500).json({ success: false, message: "Error updating heartbeat" });
        }
    }
}

module.exports = StreamController;
