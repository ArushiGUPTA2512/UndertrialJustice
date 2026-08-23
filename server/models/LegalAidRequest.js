const mongoose = require("mongoose");

const legalAidRequestSchema =
  new mongoose.Schema(
    {
      prisoner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Prisoner",
        required: true,
      },

      requestType: {
        type: String,
        enum: [
          "Legal Representation",
          "Bail Assistance",
          "UTRC Assistance",
          "Legal Information",
        ],
        required: true,
      },

      priority: {
        type: String,
        enum: [
          "Low",
          "Medium",
          "High",
          "Urgent",
        ],
        default: "Medium",
      },

      description: {
        type: String,
        required: true,
        trim: true,
      },

      status: {
        type: String,
        enum: [
          "Pending",
          "Under Review",
          "Assigned",
          "Resolved",
          "Rejected",
        ],
        default: "Pending",
      },

      lawyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
      },

      assignedAt: {
        type: Date,
        default: null,
      },

      resolvedAt: {
        type: Date,
        default: null,
      },
    },
    {
      timestamps: true,
    }
  );

module.exports = mongoose.model(
  "LegalAidRequest",
  legalAidRequestSchema
);