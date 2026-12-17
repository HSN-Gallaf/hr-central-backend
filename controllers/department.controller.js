const Department = require("../models/Department");
const Employee = require("../models/Employee");
const Position = require("../models/Position");

const createOneDepartment = async (req, res) => {
  try {
    const { name, description, status, manager } = req.body;

    const departmentManager = manager ? manager : null;

    if (!name)
      return res.status(400).json({ message: "Department name is required" });

    const foundManger = await Employee.findById(departmentManager);

    if (departmentManager && !foundManger)
      return res.status(404).json({ message: "Manager not found" });

    const department = await Department.create({
      name: name,
      description: description,
      manager: departmentManager,
      status: status,
    });

    return res.status(201).json(department);
  } catch (err) {
    console.log(err);
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }

    if (err.code === 11000) {
      return res.status(409).json({
        message: "Task name already exists",
      });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getAllManagers = async (req, res) => {
  try {
    // const foundManagers = await Position.find({ title: "manager" }).populate(
    //   "employees",
    // );
    const foundPosition = await Position.findOne({ title: "manager" });

    if (!foundPosition)
      return res.status(404).json({ message: "Position not found" });

    const foundManagers = await Employee.find({ position: foundPosition._id });

    res.status(200).json(foundManagers);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getAllDepartments = async (req, res) => {
  try {
    const departments = await Department.find().populate("manager");

    return res.status(200).json(departments);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getOneDepartment = async (req, res) => {
  try {
    const foundDepartment = await Department.findById(req.params.departmentId);

    if (!foundDepartment)
      return res.status(404).json({ message: "Department not found" });

    return res.status(200).json(foundDepartment);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const updateOneDepartment = async (req, res) => {
  try {
    const foundDepartment = await Department.findById(req.params.departmentId);

    if (!foundDepartment)
      return res.status(404).json({ message: "Department not found" });

    const { name, description, manager, status } = req.body;

    req.body.manager = req.body.manager ? req.body.manager : null;

    const foundManger = await Employee.findById(manager);

    if (manager && !foundManger)
      return res.status(404).json({ message: "Manager not found" });

    const department = await Department.findByIdAndUpdate(
      req.params.departmentId,
      {
        name: name,
        description: description,
        manager: manager || null,
        status: status,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    return res.status(201).json(department);
  } catch (err) {
    console.log(err);
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }

    if (err.code === 11000) {
      return res.status(409).json({
        message: "Task name already exists",
      });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createOneDepartment,
  getAllManagers,
  getAllDepartments,
  getOneDepartment,
  updateOneDepartment,
};
