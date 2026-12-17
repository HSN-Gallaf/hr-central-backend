const Position = require("../models/Position");
const Department = require("../models/Department");

const createOnePosition = async (req, res) => {
  try {
    const { title, description, status, department } = req.body;

    const foundDepartment = await Department.findById(department);

    if (!foundDepartment)
      return res.status(404).json({ message: "Deparmtment not found" });

    if (!title || !description)
      return res
        .status(400)
        .json({ message: "Title and description is required" });

    const createdPosition = await Position.create({
      title: title,
      description: description,
      status: status,
      department: department,
    });

    return res.status(201).json(createdPosition);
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

const getAllPositions = async (req, res) => {
  try {
    const allPositions = await Position.find().populate("department");

    return res.status(200).json(allPositions);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getOnePosition = async (req, res) => {
  try {
    const foundPosition = await Position.findById(req.params.positionId);

    if (!foundPosition)
      return res.status(404).json({ message: "Position not found" });

    return res.status(200).json(foundPosition);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const updateOnePosition = async (req, res) => {
  try {
    const foundPosition = await Position.findById(req.params.positionId);

    if (!foundPosition)
      return res.status(404).json({ message: "Position not found" });

    const { title, description, department, status } = req.body;

    const foundDepartment = await Department.findById(department);

    if (!foundDepartment)
      return res.status(404).json({ message: "Deparmtment not found" });

    const updatedPosition = await Position.findByIdAndUpdate(
      req.params.positionId,
      {
        title: title,
        description: description,
        status: status,
        department: department,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    return res.status(200).json(updatedPosition);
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
  createOnePosition,
  getAllPositions,
  getOnePosition,
  updateOnePosition,
};
