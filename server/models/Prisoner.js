const mongoose = require("mongoose");

const prisonerSchema = new mongoose.Schema(
  {
    prisonerId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    age: {
      type: Number,
      min: 18,
    },

    gender: {
      type: String,
      enum: [
        "Male",
        "Female",
        "Other",
      ],
    },

    prisonName: {
      type: String,
      trim: true,
    },

    state: {
      type: String,
      trim: true,
    },

    district: {
      type: String,
      trim: true,
    },

    caseNumber: {
      type: String,
      trim: true,
    },

    FIRNumber: {
      type: String,
      trim: true,
    },

    sections: {
      type: [String],
      default: [],
    },

    courtName: {
      type: String,
      trim: true,
    },

    arrestDate: {
      type: Date,
    },

    bailStatus: {
      type: String,
      enum: [
        "Pending",
        "Granted",
        "Rejected",
      ],
      default: "Pending",
    },

    crime: {
      type: String,
      trim: true,
    },

    address: {
      type: String,
      trim: true,
    },

    lawyerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    status: {
      type: String,
      enum: [
        "In Custody",
        "Released",
        "Transferred",
      ],
      default: "In Custody",
    },
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.model(
    "Prisoner",
    prisonerSchema
  );