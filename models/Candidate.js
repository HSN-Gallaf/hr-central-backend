const mongoose = require("mongoose");

const { isEmail } = require("validator");

const candidateSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      validate: {
        validator: isEmail,
        message: "Please enter a valid email address",
      },
    },
    phone: {
      type: String,
      minLength: [8, "Phone number must be exactly 8 characters"],
      maxLength: [8, "Phone number must be exactly 8 characters"],
    },
    cvImage: {
      type: String,
      trim: true,
    },
    linkedinUrl: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ["applied", "hired", "rejected"],
      default: "applied",
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);

const Candidate = mongoose.model("Candidate", candidateSchema);

module.exports = Candidate;
