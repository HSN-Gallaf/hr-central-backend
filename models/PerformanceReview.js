const mongoose = require("mongoose");

const performanceReviewSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },
    reviewer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    reviewFrom: {
      type: Date,
      required: true,
    },
    reviewEnd: {
      type: Date,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    strengths: {
      type: [String],
    },
    weaknesses: {
      type: [String],
    },
    comments: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

const PerformanceReview = mongoose.model(
  "PerformanceReview",
  performanceReviewSchema,
);

module.exports = PerformanceReview;
