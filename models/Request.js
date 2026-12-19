const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
  {
    requestType: {
      type: String,
      enum: ["annual-leave", "sick-leave", "salary-increase", "other"],
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    attachment: {
      type: String,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
    },
    reviewer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    reviewComment: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

const Request = mongoose.model("Request", requestSchema);

module.exports = Request;
