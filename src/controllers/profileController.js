const ProfileModel = require('../models/profile');

class ProfileController {
    // POST /api/profiles
    static async createProfile(req, res) {
        try {
            const userId = req.user.userId; // from authenticateToken
            const { name, avatar, isKids, ageGroup, contentLanguages } = req.body;

            // (Optional: you could store contentLanguages in a separate table, but skipping since schema doesn't have it directly)

            const profileId = await ProfileModel.createProfile({
                userId, name, avatar, isKids, ageGroup
            });

            return res.json({
                success: true,
                profile: {
                    id: profileId,
                    name,
                    avatar,
                    isKids,
                    ageGroup,
                    contentLanguages
                }
            });
        } catch (err) {
            console.error("Create Profile Error:", err);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }

    // GET /api/profiles
    static async getProfiles(req, res) {
        try {
            const userId = req.user.userId;
            const profiles = await ProfileModel.getProfilesByUserId(userId);

            return res.json({
                success: true,
                profiles
            });
        } catch (err) {
            console.error("Get Profiles Error:", err);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }

    // POST /api/profiles/:id/select
    static async selectProfile(req, res) {
        try {
            const userId = req.user.userId;
            const { id } = req.params;

            const profile = await ProfileModel.getProfileById(id, userId);
            if (!profile) {
                return res.status(404).json({ success: false, message: "Profile not found" });
            }

            // Here you can store "active profile" in Redis/session, but for now just return success
            return res.json({
                success: true,
                message: `Profile ${profile.name} selected`,
                profile
            });
        } catch (err) {
            console.error("Select Profile Error:", err);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }

    // PUT /api/profiles/:id/settings
    static async updateProfileSettings(req, res) {
        try {
            const userId = req.user.userId;
            const { id } = req.params;
            const updates = req.body;

            const updated = await ProfileModel.updateProfile(id, userId, updates);
            if (!updated) {
                return res.status(404).json({ success: false, message: "Profile not found or no changes applied" });
            }

            const profile = await ProfileModel.getProfileById(id, userId);

            return res.json({
                success: true,
                profile
            });
        } catch (err) {
            console.error("Update Profile Error:", err);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }
}

module.exports = ProfileController;
