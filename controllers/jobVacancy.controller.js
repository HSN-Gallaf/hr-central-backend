const JobVacancy = require("../models/JobVacancy");
const Position = require("../models/Position");

const createOneVacancy = async (req, res) => {
  try {
    const {
      title,
      description,
      employmentType,
      minSalary,
      maxSalary,
      availableSlots,
      position,
      status,
    } = req.body;

    if (!title || !description || !employmentType || !position) {
      return res.status(400).json({
        message:
          "Title, description, employmentType, and position are required",
      });
    }

    const foundPosition = await Position.findById(position);

    if (!foundPosition)
      return res.status(404).json({ message: "Position not found" });

    const createdVacancy = await JobVacancy.create({
      title,
      description,
      employmentType,
      minSalary,
      maxSalary,
      availableSlots,
      position,
      status,
    });

    return res.status(201).json(createdVacancy);
  } catch (err) {
    console.log(err);
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getAllVacancies = async (req, res) => {
  try {
    const allVacancies = await JobVacancy.find().populate([
      "position",
      "candidates",
    ]);

    return res.status(200).json(allVacancies);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getOneVacancy = async (req, res) => {
  try {
    const foundVacancy = await JobVacancy.findById(
      req.params.vacancyId,
    ).populate(["position", "candidates"]);

    if (!foundVacancy) {
      return res.status(404).json({ message: "Job vacancy not found" });
    }

    return res.status(200).json(foundVacancy);
  } catch (err) {
    console.log(err);
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid vacancy ID" });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const updateOneVacancy = async (req, res) => {
  try {
    const foundVacancy = await JobVacancy.findById(req.params.vacancyId);

    if (!foundVacancy) {
      return res.status(404).json({ message: "Job vacancy not found" });
    }

    const {
      title,
      description,
      employmentType,
      minSalary,
      maxSalary,
      availableSlots,
      position,
      status,
    } = req.body;

    const updatedVacancy = await JobVacancy.findByIdAndUpdate(
      req.params.vacancyId,
      {
        title,
        description,
        employmentType,
        minSalary,
        maxSalary,
        availableSlots,
        position,
        status,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    return res.status(200).json(updatedVacancy);
  } catch (err) {
    console.log(err);
    if (err.name === "ValidationError" || err.name === "CastError") {
      return res.status(400).json({
        message: err.message,
      });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const deleteOneVacancy = async (req, res) => {
  try {
    const deletedVacancy = await JobVacancy.findByIdAndDelete(
      req.params.vacancyId,
    );

    if (!deletedVacancy) {
      return res.status(404).json({ message: "Job vacancy not found" });
    }

    return res.sendStatus(204);
  } catch (err) {
    console.log(err);
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid vacancy ID" });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getVacancyCandidates = async (req, res) => {
  try {
    const vacancy = await JobVacancy.findById(req.params.vacancyId).populate(
      "candidates",
    );

    if (!vacancy)
      return res.status(404).json({ message: "Job Vacancy not found" });

    return res.status(200).json({
      candidates: vacancy.candidates,
    });
  } catch (err) {
    console.log(err);
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid vacancy ID" });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createOneVacancy,
  getAllVacancies,
  getOneVacancy,
  updateOneVacancy,
  deleteOneVacancy,
  getVacancyCandidates,
};
