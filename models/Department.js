const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    description: {
      type: String,
    },
    manager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
    },
    positions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Position",
      },
    ],
    vacancies: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vacancy",
      },
    ],
  },
  {
    timestamps: true,
  },
);

const Department = mongoose.model("Department", departmentSchema);

module.exports = Department;
