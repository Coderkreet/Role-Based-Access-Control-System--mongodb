const userModel = require("../models/user.model");
const bcryptjs = require("bcryptjs");

exports.getAllUsers = async (req, res) => {
    try {
        const users = await userModel.find().populate('roleId').select("-password");
        res.status(200).json({ success: true, users });
    } catch (error) {
        console.error("GetAllUsers Error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, dob, gender, mobileNo, email, username, roleId, roleName, status } = req.body;

        const updatedUser = await userModel.findByIdAndUpdate(
            id,
            { name, dob, gender, mobileNo, email, username, roleId, roleName, status },
            { new: true }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.status(200).json({ success: true, message: "User updated successfully", user: updatedUser });
    } catch (error) {
        console.error("UpdateUser Error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedUser = await userModel.findByIdAndDelete(id);

        if (!deletedUser) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.status(200).json({ success: true, message: "User deleted successfully" });
    } catch (error) {
        console.error("DeleteUser Error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}
