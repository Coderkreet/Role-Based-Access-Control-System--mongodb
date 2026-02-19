const userModel = require("../models/user.model");
const roleModel = require("../models/role.model");
const bcryptjs = require("bcryptjs");
const jsonwebtoken = require("jsonwebtoken");

exports.registerClient = async (req, res) => {
    try {
        const { name, dob, gender, mobileNo, email, username, password, roleId } = req.body;

        if (!name || !email || !password || !username || !roleId) {
            return res.status(400).json({ success: false, message: "Required fields are missing" });
        }

        const emailExists = await userModel.findOne({ email });
        if (emailExists) {
            return res.status(400).json({ success: false, message: "Email already exists" });
        }

        const usernameExists = await userModel.findOne({ username });
        if (usernameExists) {
            return res.status(400).json({ success: false, message: "Username already exists" });
        }

        const role = await roleModel.findById(roleId);
        if (!role) {
            return res.status(400).json({ success: false, message: "Invalid role selected" });
        }

        const hashedPassword = await bcryptjs.hash(password, 10);

        const newUser = new userModel({
            name,
            dob,
            gender,
            mobileNo,
            email,
            username,
            password: hashedPassword,
            roleId,
            roleName: role.name,
            status: "Active"
        });

        await newUser.save();

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.roleName
            }
        });
    } catch (error) {
        console.error("Register Error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

exports.loginClient = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Email and password are required" });
        }

        const user = await userModel.findOne({ email }).populate('roleId');
        if (!user) {
            return res.status(400).json({ success: false, message: "Invalid email or password" });
        }

        const isPasswordValid = await bcryptjs.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ success: false, message: "Invalid email or password" });
        }

        const token = jsonwebtoken.sign(
            { id: user._id, role: user.roleName },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            success: true,
            message: "User logged in successfully",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.roleName,
                permissions: user.roleId ? user.roleId.permissions : {}
            }
        });
    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

exports.getMe = async (req, res) => {
    try {
        const user = await userModel.findById(req.user.id).populate('roleId');
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.status(200).json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.roleName,
                permissions: user.roleId ? user.roleId.permissions : {}
            }
        });
    } catch (error) {
        console.error("GetMe Error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}
