// const CaseStudy = require("../models/caseStudy.model.js");

const CaseStudyModel = require("../models/caseStudy.model.js");
const imagekit = require("../utils/imagekit");

// Public API: Get all case studies (like blogs)
exports.getAllCaseStudies = async (req, res) => {
  try {
    const caseStudies = await CaseStudyModel.find()
      .select("-__v")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Case studies retrieved successfully",
      data: caseStudies,
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving case studies",
      error: error.message,
      success: false,
    });
  }
};

// Public API: Get single case study by ID (like single blog)
exports.getCaseStudyById = async (req, res) => {
  try {
    const { id } = req.params;

    const caseStudy = await CaseStudyModel.findById(id);

    if (!caseStudy) {
      return res.status(404).json({
        message: "Case study not found",
        success: false,
      });
    }

    res.status(200).json({
      message: "Case study retrieved successfully",
      data: caseStudy,
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving case study",
      error: error.message,
      success: false,
    });
  }
};

// Private API: Create case study (Only authenticated users)
exports.createCaseStudy = async (req, res) => {
  try {
    const { title, companyDetails, image, metrics, challenge, solution, timeline, testimonials } = req.body;

    // Validation
    if (!title || !companyDetails || !image || !challenge || !solution) {
      return res.status(400).json({
        message: "Title, company details, image, challenge, and solution are required",
        success: false,
      });
    }

    // Handle image upload to ImageKit
    let uploadedImage = null;

    if (image) {
      // Extract base64 string from image object or use directly if string
      let imageData = null;
      if (image && typeof image === "object" && image.url) {
        imageData = image.url;
      } else if (image && typeof image === "string") {
        imageData = image;
      }

      if (imageData && imageData.startsWith("data:image/")) {
        const base64Img = imageData;

        if (!base64Img || !base64Img.startsWith("data:image/")) {
          return res.status(400).json({
            message: "Invalid image format",
            success: false,
          });
        }

        const fileName = `case-study-${Date.now()}.jpg`;

        const uploadResult = await imagekit.upload({
          file: base64Img,
          fileName: fileName,
          folder: "/case-studies",
        });

        uploadedImage = {
          url: uploadResult.url,
          id: uploadResult.fileId || `img_${Date.now()}`
        };
      } else if (typeof image === "object" && image.url && image.id) {
        // Image object already has url and id
        uploadedImage = image;
      }
    }

    const newCaseStudy = new CaseStudyModel({
      title,
      companyDetails,
      image: uploadedImage,
      metrics,
      challenge,
      solution,
      timeline,
      testimonials,
    });

    await newCaseStudy.save();

    res.status(201).json({
      message: "Case study created successfully",
      data: newCaseStudy,
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating case study",
      error: error.message,
      success: false,
    });
  }
};

// Private API: Update case study (Only authenticated users)
exports.updateCaseStudy = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, companyDetails, image, metrics, challenge, solution, timeline, testimonials } = req.body;

    const caseStudy = await CaseStudyModel.findById(id);

    if (!caseStudy) {
      return res.status(404).json({
        message: "Case study not found",
        success: false,
      });
    }

    // Handle image upload to ImageKit if new image is provided
    console.log("📸 Image received:", {
      exists: !!image,
      type: typeof image,
      isString: typeof image === "string",
      isObject: typeof image === "object",
      hasUrl: image && typeof image === "object" && image.url,
      preview: typeof image === "string" ? image.substring(0, 50) : image
    });

    // Extract base64 string from image object or use directly if string
    let imageData = null;
    if (image && typeof image === "object" && image.url) {
      console.log("📦 Extracting URL from image object");
      imageData = image.url;
    } else if (image && typeof image === "string") {
      imageData = image;
    }

    if (imageData && typeof imageData === "string" && imageData.startsWith("data:image/")) {
      console.log("✅ Uploading new image to ImageKit...");
      const base64Img = imageData;

      if (!base64Img || !base64Img.startsWith("data:image/")) {
        return res.status(400).json({
          message: "Invalid image format",
          success: false,
        });
      }

      const fileName = `case-study-${Date.now()}.jpg`;

      const uploadResult = await imagekit.upload({
        file: base64Img,
        fileName: fileName,
        folder: "/case-studies",
      });

      console.log("✅ ImageKit upload successful:", uploadResult.url);
      // Save as object with url and id to match schema
      caseStudy.image = {
        url: uploadResult.url,
        id: uploadResult.fileId || `img_${Date.now()}`
      };
    } else if (imageData && typeof imageData === "string") {
      // If image is a string but not base64, assume it's already an uploaded URL
      console.log("📌 Using existing URL:", imageData);
      caseStudy.image = {
        url: imageData,
        id: image.id || `img_${Date.now()}`
      };
    } else if (image && typeof image === "object" && image.url && !imageData) {
      // If image object is passed without base64 (already uploaded)
      console.log("📌 Using existing image object");
      caseStudy.image = image;
    } else {
      console.log("⚠️ Image not updated - invalid format or type");
    }

    // Update fields if provided
    if (title) caseStudy.title = title;
    if (companyDetails) caseStudy.companyDetails = companyDetails;
    if (metrics) caseStudy.metrics = metrics;
    if (challenge) caseStudy.challenge = challenge;
    if (solution) caseStudy.solution = solution;
    if (timeline) caseStudy.timeline = timeline;
    if (testimonials) caseStudy.testimonials = testimonials;

    console.log("💾 Saving case study with image:", caseStudy.image);

    await caseStudy.save();

    res.status(200).json({
      message: "Case study updated successfully",
      data: caseStudy,
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating case study",
      error: error.message,
      success: false,
    });
  }
};

// Private API: Delete case study (Only authenticated users)
exports.deleteCaseStudy = async (req, res) => {
  try {
    const { id } = req.params;

    const caseStudy = await CaseStudyModel.findByIdAndDelete(id);

    if (!caseStudy) {
      return res.status(404).json({
        message: "Case study not found",
        success: false,
      });
    }

    res.status(200).json({
      message: "Case study deleted successfully",
      data: caseStudy,
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting case study",
      error: error.message,
      success: false,
    });
  }
};
