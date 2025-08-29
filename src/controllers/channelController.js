const ChannelModel = require('../models/channel')

const ChannelController = {
    async getChannels(req, res) {
        try {
            const channels = await ChannelModel.getAll();

            const formatted = channels.map(ch => ({
                id: ch.id,
                name: ch.name,
                category: ch.category,
                language: ch.language,
                streamUrl: ch.stream_url,
                isPremium: !!ch.is_premium,
                currentProgram: ch.current_title ? {
                    title: ch.current_title,
                    startTime: ch.start_time,
                    endTime: ch.end_time
                } : null
            }));

            res.json({ success: true, channels: formatted });
        } catch (err) {
            console.error("Error fetching channels:", err.message);
            res.status(500).json({ success: false, error: "Internal server error" });
        }
    },

    async getEPG(req, res) {
        try {
            const { id } = req.params;
            const { date } = req.query;

            const channel = await ChannelModel.getById(id);
            if (!channel) {
                return res.status(404).json({ success: false, error: "Channel not found" });
            }

            const programs = await ChannelModel.getEPG(id, date);

            res.json({
                success: true,
                channel: channel.name,
                date: date || new Date().toISOString().slice(0, 10),
                programs
            });
        } catch (err) {
            console.error("Error fetching EPG:", err.message);
            res.status(500).json({ success: false, error: "Internal server error" });
        }
    }
};

module.exports = ChannelController
