const bcrypt = require("bcrypt");
const Tenant = require("../models/Tenant");
const User = require("../models/User");
const LoginLog = require("../models/loginLog");

// REGISTER CONTROLLER
exports.register = async (req, res) => {
    try {
        const { companyName, email, password } = req.body;

        // basic validation
        if (!companyName || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // create tenant
        const tenant = await Tenant.create({ companyName });

        // hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // create admin user
        const user = await User.create({
            tenantId: tenant._id,
            email,
            passwordHash,
            role: "ADMIN",
        });

        return res.status(201).json({
            message: "Tenant and Admin user created",
            tenantId: tenant._id,
            userId: user._id,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Registration failed" });
    }
};

//-------------
const jwt = require("jsonwebtoken");

// LOGIN CONTROLLER
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password required" });
        }

        // find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // compare password
        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // create JWT
        const token = jwt.sign(
            {
                userId: user._id,
                tenantId: user.tenantId,
                role: user.role,
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        // capture login metadata
        const ipAddress =
            req.headers["x-forwarded-for"] || req.socket.remoteAddress;

        const userAgent = req.headers["user-agent"];

        // save login log
        await LoginLog.create({
            tenantId: user.tenantId,
            userId: user._id,
            ipAddress,
            userAgent,
        });

        return res.status(200).json({
            message: "Login successful",
            token,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Login failed" });
    }
};