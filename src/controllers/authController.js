const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/user');
const db = require("../config/database")

const SECRET = "secret_code"; // put in env in production

class AuthController {
    // POST /api/auth/register
    static async register(req, res) {
        try {
            const { name, email, password, phone, country } = req.body;

            // check if email already exists
            const existing = await UserModel.findByEmail(email);
            if (existing) {
                return res.status(400).json({ success: false, message: "Email already exists" });
            }

            const hashedPassword = await bcrypt.hash(password, 10);
            const userId = await UserModel.createUser({ name, email, password: hashedPassword, phone, country });

            const token = jwt.sign({ userId }, SECRET, { expiresIn: "7d" });

            return res.json({
                success: true,
                message: "Registration successful",
                userId,
                token
            });
        } catch (err) {
            console.error("Register error:", err);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }

    // POST /api/auth/login
    static async login(req, res) {
        try {
            const { email, password } = req.body;

            const user = await UserModel.findByEmail(email);
            if (!user) {
                return res.status(400).json({ success: false, message: "Invalid credentials" });
            }

            const valid = await bcrypt.compare(password, user.password);
            if (!valid) {
                return res.status(400).json({ success: false, message: "Invalid credentials" });
            }

            const token = jwt.sign({ userId: user.id }, SECRET, { expiresIn: "7d" });

            const subscription = await UserModel.getActiveSubscription(user.id);
            const profiles = await UserModel.findProfilesByUserId(user.id);

            return res.json({
                success: true,
                token,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    subscriptionType: subscription?.subscriptionType || null,
                    subscriptionExpiry: subscription?.subscriptionExpiry || null
                },
                profiles
            });
        } catch (err) {
            console.error("Login error:", err);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }

    // POST /api/auth/verify-otp
    static async verifyOtp(req, res) {
        try {
            const { phone, otp } = req.body;

            // For now, just mock OTP = "123456"
            if (otp !== "123456") {
                return res.status(400).json({ success: false, message: "Invalid OTP" });
            }

            // Check if user exists
            const user = await db.get(`SELECT * FROM users WHERE phone = ?`, [phone]);
            if (!user) {
                return res.status(404).json({ success: false, message: "User not found" });
            }

            const token = jwt.sign({ userId: user.id }, SECRET, { expiresIn: "7d" });

            return res.json({
                success: true,
                token
            });
        } catch (err) {
            console.error("OTP error:", err);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }
}

module.exports = AuthController;
