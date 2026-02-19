const mongoose = require("mongoose");

const CaseStudySchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        companyDetails: {
            heading: { type: String, required: true },
            location: { type: String, required: true },
            date: { type: String, required: true }, // "Oct 2024 - Dec 2024"
            employeeSize: { type: Number, required: true },
        },

        image: {
            url: { type: String, required: true },
            id: { type: String, required: true },
        },

        metrics: {
          callsHandled: { 
            value: { type: Number },
            description: { type: String }
          },
          callResolutionRate: { 
            value: { type: Number },
            unit: { type: String, default: "%" },
            description: { type: String }
          },
          avgHandleTime: { 
            value: { type: Number },
            unit: { type: String, default: "min" },
            description: { type: String }
          },
          customerSatisfaction: { 
            value: { type: Number },
            outOf: { type: Number },
            description: { type: String }
          },
          costSavings: { 
            value: { type: String },
            description: { type: String }
          },
        },

        challenge: {
            type: String,
            required: true,
        },

        solution: {
            type: String,
            required: true,
        },

        timeline: {
          description: {
            type: String,
            required: true,
          },
        
          phases: [
            {
              phase: {
                type: String, // "Phase 1: Implementation"
                required: true,
              },
        
              duration: {
                type: String, // "2 weeks"
                required: true,
              },
        
              tags: [
                {
                  title: {
                    type: String, // "System Audit"
                    required: true,
                  },
                },
              ],
            },
          ],
        },

        testimonials: {
            quote: {
                type: String, // 50–60 words
                required: true,
            },
            name: {
                type: String,
                required: true,
            },
            designation: {
                type: String,
                required: true,
            },
            image: {
                url: { type: String, required: true },
                id: { type: String, required: true },
            },
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("CaseStudy", CaseStudySchema);