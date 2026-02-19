const express = require('express');
const { getAllUsers, updateUser, deleteUser } = require('../controllers/user.controller');
const authMiddleware = require('../middlewares/student.middleware');
const userrouter = express.Router();

userrouter.get("/", authMiddleware, getAllUsers);
userrouter.put("/:id", authMiddleware, updateUser);
userrouter.delete("/:id", authMiddleware, deleteUser);

module.exports = userrouter;
