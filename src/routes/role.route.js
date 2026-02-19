const express = require('express');
const { getAllRoles, createRole, updateRole, deleteRole } = require('../controllers/role.controller');
const authMiddleware = require('../middlewares/student.middleware'); // Reusing the same middleware for now
const rolerouter = express.Router();

rolerouter.get("/", authMiddleware, getAllRoles);
rolerouter.post("/", authMiddleware, createRole);
rolerouter.put("/:id", authMiddleware, updateRole);
rolerouter.delete("/:id", authMiddleware, deleteRole);

module.exports = rolerouter;
