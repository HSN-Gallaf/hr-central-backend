const { sendResetLink } = require("../helper/sendResetLink");
const Employee = require("../models/Employee");
const Position = require("../models/Position");
const Department = require("../models/Department");
const User = require("../models/User");
const crypto = require("crypto");
const bcrypt = require("bcrypt");
const emailQueue = require("../queue/emailQueue");

const createOneEmployee = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      phone,
      city,
      employmentStatus,
      salary,
      employmentType,
      department,
      position,
      username,
      role,
    } = req.body;

    if (
      !firstName ||
      !lastName ||
      !phone ||
      !city ||
      !salary ||
      !employmentStatus ||
      !employmentType ||
      !position ||
      !department ||
      !username
    )
      return res.status(400).json({ message: "There are some missing fields" });

    const foundPosition = await Position.findById(position);

    if (!foundPosition)
      return res.status(404).json({ message: "Position not found " });

    const foundDepartment = await Department.findById(department);

    if (!foundDepartment)
      return res.status(404).json({ message: "Department not found" });

    const employee = await Employee.create({
      firstName: firstName,
      lastName: lastName,
      phone: phone,
      city: city,
      employmentStatus: employmentStatus,
      salary: salary,
      employmentType: employmentType,
      department: department,
      position: position,
    });

    // generate random password
    const tempPassword = crypto.randomBytes(32).toString("hex");
    // const password = "123";

    const createdUser = await User.create({
      username: username,
      hashedPassword: await bcrypt.hash(tempPassword, 12),
      role: role,
      employee: employee._id,
    });

    const rawToken = crypto.randomBytes(32).toString("hex");
    // console.log(rawToken);
    const hashedToken = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const updatedUser = await User.findByIdAndUpdate(
      createdUser._id,
      {
        hashedToken: hashedToken,
        passwordResetExpires: expiresAt,
      },
      {
        returnDocument: true,
        runValidators: true,
      },
    );

    await emailQueue.add("send-reset-link", {
      email: createdUser.username,
      rawToken: rawToken,
    });

    // await sendResetLink(createdUser.username, rawToken);

    return res.status(201).json(createdUser);
  } catch (err) {
    console.log(err);
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }

    if (err.code === 11000) {
      return res
        .status(400)
        .json({ message: "This email/username is already registered." });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getAllEmployees = async (req, res) => {
  try {
    const { q, department } = req.query;
    const filter = {};
    if (req.query.q) {
      filter["$or"] = [
        { firstName: { $regex: q, $options: "i" } },
        { lastName: { $regex: q, $options: "i" } },
      ];
    }

    if (department) {
      filter.department = department;
    }

    const allEmployees = await Employee.find(filter).populate([
      "department",
      "position",
    ]);

    return res.status(200).json(allEmployees);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getOneEmployee = async (req, res) => {
  try {
    const foundEmployee = await Employee.findById(
      req.params.employeeId,
    ).populate(["department", "position"]);

    if (!foundEmployee)
      return res.status(404).json({ message: "Employee not found" });

    const foundUser = await User.findOne({ employee: foundEmployee._id });

    if (!foundUser)
      return res.status(404).json({ message: "User account not found" });

    return res.status(200).json({
      employee: foundEmployee,
      user: foundUser,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const updateOneEmployee = async (req, res) => {
  try {
    const foundEmployee = Employee.find(req.params.employeeId);

    if (!foundEmployee)
      return res.status(404).json({ message: "Employee not found" });

    const {
      firstName,
      lastName,
      phone,
      city,
      employmentStatus,
      salary,
      employmentType,
      department,
      position,
      username,
      role,
    } = req.body;

    if (
      !firstName ||
      !lastName ||
      !phone ||
      !city ||
      !salary ||
      !employmentStatus ||
      !employmentType ||
      !department ||
      !position ||
      !username
    )
      return res.status(400).json({ message: "There are some missing fields" });

    const foundPosition = await Position.findById(position);

    if (!foundPosition)
      return res.status(404).json({ message: "Position not found " });

    const foundDepartment = await Department.findById(department);

    if (!foundDepartment)
      return res.status(404).json({ message: "Department not found" });

    const employee = await Employee.findByIdAndUpdate(
      req.params.employeeId,
      {
        firstName: firstName,
        lastName: lastName,
        phone: phone,
        city: city,
        employmentStatus: employmentStatus,
        salary: salary,
        employmentType: employmentType,
        department: department,
        position: position,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    const foundUser = await User.findOne({ employee: employee._id });

    if (!foundUser)
      return res
        .status(404)
        .json({ message: "This employee does not have user account" });

    const updatedUser = await User.findByIdAndUpdate(
      foundUser._id,
      {
        username: username,
        role: role,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    return res.status(200).json({
      employee: employee,
      user: updatedUser,
    });
  } catch (err) {
    console.log(err);
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }

    if (err.code === 11000) {
      res
        .status(400)
        .json({ message: "This email/username is already registred." });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createOneEmployee,
  getAllEmployees,
  getOneEmployee,
  updateOneEmployee,
};
