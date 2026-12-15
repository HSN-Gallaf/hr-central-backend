const mongoose = require("mongoose");

const positionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
    },
    isActive: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Position = mongoose.model("Position", positionSchema);

module.exports = Position;
