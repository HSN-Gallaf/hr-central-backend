const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema(
  {
    candidate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Candidate",
      required: true,
    },
    interviewer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    jobVacancy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "JobVacancy",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    interviewType: {
      type: String,
      enum: ["online", "onsite"],
      default: "onsite",
    },
    location: {
      type: String,
    },
    status: {
      type: String,
      enum: ["scheduled", "completed", "cancelled", "no-show"],
      default: "scheduled",
    },
    feedback: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true },
);

const Interview = mongoose.model("Interview", interviewSchema);

module.exports = Interview;
