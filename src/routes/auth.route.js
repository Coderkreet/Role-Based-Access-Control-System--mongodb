const express = require('express');
const { loginClient, registerClient, getMe } = require('../controllers/auth.controller');
const studentMiddleware = require('../middlewares/student.middleware');
const authrouter = express.Router();

authrouter.post("/register", registerClient);
authrouter.post("/login", loginClient);
authrouter.get("/me", studentMiddleware, getMe);

module.exports = authrouter;
