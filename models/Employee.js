const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
      minLength: [8, "Phone number must be exactly 8 characters"],
      maxLength: [8, "Phone number must be exactly 8 characters"],
    },
    city: {
      type: String,
      required: true,
    },
    hireDate: {
      type: Date,
      required: true,
      default: Date.now,
    },
    employmentStatus: {
      type: String,
      enum: [
        "active",
        "suspended",
        "probation",
        "notice period",
        "resigned",
        "retired",
      ],
    },
    salary: {
      type: Number,
      required: true,
    },
    employmentType: {
      type: String,
      enum: ["full-time", "part-time", "training", "contract"],
    },
    // user: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: "User",
    //   unique: true,
    // },
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },
    position: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Position",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Employee = mongoose.model("Employee", employeeSchema);

module.exports = Employee;
