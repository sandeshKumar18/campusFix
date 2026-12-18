require('dotenv').config();
const jwt = require('jsonwebtoken');

async function adminLogin(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;

        if (!adminEmail || !adminPassword || !process.env.JWT_SECRET) {
            throw new Error("Admin environment configuration missing");
        }

        if (
            email.trim().toLowerCase() !== adminEmail.trim().toLowerCase() ||
            password !== adminPassword
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            {
                email: adminEmail,
                role: 'admin'
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200)
            .cookie('token', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
                maxAge: 24 * 60 * 60 * 1000
            })
            .json({
                success: true,
                message: "Logged in successfully",
                user: {
                    email: adminEmail,
                    role: 'admin'
                }
            });

    } catch (err) {
        console.error("Admin Login Error:", err);

        return res.status(500).json({
            success: false,
            message: "Authentication failed"
        });
    }
}

module.exports = { adminLogin };
