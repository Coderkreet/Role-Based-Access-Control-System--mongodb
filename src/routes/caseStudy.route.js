const express = require("express");
const {
  getAllCaseStudies,
  getCaseStudyById,
  createCaseStudy,
  updateCaseStudy,
  deleteCaseStudy,
} = require("../controllers/caseStudy.controller");
const studentMiddleware = require("../middlewares/student.middleware");

const router = express.Router();

// Public Routes (No authentication required)
router.get("/blogs", getAllCaseStudies); // Get all case studies
router.get("/blog/:id", getCaseStudyById); // Get single case study by ID

// Private Routes (Authentication required)
router.post("/create", studentMiddleware, createCaseStudy); // Create case study
router.put("/update/:id", studentMiddleware, updateCaseStudy); // Update case study
router.delete("/delete/:id", studentMiddleware, deleteCaseStudy); // Delete case study

module.exports = router;