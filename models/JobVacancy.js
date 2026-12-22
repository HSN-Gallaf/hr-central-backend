const mongoose = require("mongoose");

const jobVacancySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    employmentType: {
      type: String,
      enum: ["full-time", "part-time", "training", "contract"],
      required: true,
    },
    minSalary: {
      type: Number,
      min: 0,
    },
    maxSalary: {
      type: Number,
      min: 0,
    },
    availableSlots: {
      type: Number,
      default: 1,
      min: 0,
    },
    position: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Position",
      required: true,
    },
    status: {
      type: String,
      enum: ["open", "paused", "closed"],
      default: "open",
    },
    candidates: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Candidate",
      },
    ],
  },
  { timestamps: true },
);

const JobVacancy = mongoose.model("JobVacancy", jobVacancySchema);

module.exports = JobVacancy;
