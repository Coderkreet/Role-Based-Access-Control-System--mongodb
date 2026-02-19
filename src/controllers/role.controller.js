const roleModel = require("../models/role.model");

exports.getAllRoles = async (req, res) => {
    try {
        const roles = await roleModel.find();
        res.status(200).json({ success: true, roles });
    } catch (error) {
        console.error("GetAllRoles Error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

exports.createRole = async (req, res) => {
    try {
        const { name, permissions, status } = req.body;

        if (!name) {
            return res.status(400).json({ success: false, message: "Role name is required" });
        }

        const roleExists = await roleModel.findOne({ name });
        if (roleExists) {
            return res.status(400).json({ success: false, message: "Role already exists" });
        }

        const newRole = new roleModel({
            name,
            permissions,
            status: status || "Active"
        });

        await newRole.save();
        res.status(201).json({ success: true, message: "Role created successfully", role: newRole });
    } catch (error) {
        console.error("CreateRole Error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

exports.updateRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, permissions, status } = req.body;

        const updatedRole = await roleModel.findByIdAndUpdate(
            id,
            { name, permissions, status },
            { new: true }
        );

        if (!updatedRole) {
            return res.status(404).json({ success: false, message: "Role not found" });
        }

        res.status(200).json({ success: true, message: "Role updated successfully", role: updatedRole });
    } catch (error) {
        console.error("UpdateRole Error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

exports.deleteRole = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedRole = await roleModel.findByIdAndDelete(id);

        if (!deletedRole) {
            return res.status(404).json({ success: false, message: "Role not found" });
        }

        res.status(200).json({ success: true, message: "Role deleted successfully" });
    } catch (error) {
        console.error("DeleteRole Error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}
