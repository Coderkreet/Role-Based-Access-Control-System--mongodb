const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

module.exports = async (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
  // console.log(token);
  if (!token) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // console.log(decoded);
    // if (decoded.role !== "student") {
    //   return res.status(401).json({ message: "Unauthorized. Only students can access this route." });
    // }

    const user = await userModel.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "User not found." });
    }

    req.user = user; // BEST approach
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};
