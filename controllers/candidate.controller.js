const Candidate = require("../models/Candidate");
const JobVacancy = require("../models/JobVacancy");

const createOneCandidate = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      cvImage,
      linkedinUrl,
      vacancyId,
    } = req.body;

    if (!firstName || !lastName || !email || !vacancyId) {
      return res.status(400).json({
        message: "firstName, lastName, email, and vacancyId are required",
      });
    }

    const foundVacancy = await JobVacancy.findById(vacancyId);
    if (!foundVacancy) {
      return res.status(404).json({ message: "Job vacancy not found" });
    }

    const createdCandidate = await Candidate.create({
      firstName,
      lastName,
      email,
      phone,
      cvImage,
      linkedinUrl,
      user: req.user._id,
    });

    await JobVacancy.findByIdAndUpdate(
      vacancyId,
      { $addToSet: { candidates: createdCandidate._id } },
      { returnDocument: "after" },
    );

    return res.status(201).json(createdCandidate);
  } catch (err) {
    console.log(err);
    if (err.code === 11000) {
      return res.status(409).json({
        message: "A candidate with this email already exists",
      });
    }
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

const getAllCandidates = async (req, res) => {
  try {
    const allCandidates = await Candidate.find();
    return res.status(200).json(allCandidates);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getMyCandidates = async (req, res) => {
  try {
    const myCandidates = await Candidate.find({ user: req.user._id });
    return res.status(200).json(myCandidates);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getOneCandidate = async (req, res) => {
  try {
    const foundCandidate = await Candidate.findById(req.params.candidateId);

    if (!foundCandidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }

    return res.status(200).json(foundCandidate);
  } catch (err) {
    console.log(err);
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid candidate ID" });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const updateOneCandidate = async (req, res) => {
  try {
    const foundCandidate = await Candidate.findById(req.params.candidateId);

    if (!foundCandidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }

    if (!foundCandidate.user.equals(req.user._id))
      return res.status(403).json({
        message: "You are not authorized to update this candidate",
      });

    const { firstName, lastName, email, phone, cvImage, linkedinUrl } =
      req.body;

    const updatedCandidate = await Candidate.findByIdAndUpdate(
      req.params.candidateId,
      {
        firstName,
        lastName,
        email,
        phone,
        cvImage,
        linkedinUrl,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    return res.status(200).json(updatedCandidate);
  } catch (err) {
    console.log(err);
    if (err.code === 11000) {
      return res.status(409).json({
        message: "A candidate with this email already exists",
      });
    }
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

const updateCandidateStatus = async (req, res) => {
  try {
    const foundCandidate = await Candidate.findById(req.params.candidateId);

    if (!foundCandidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }

    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    const updatedCandidate = await Candidate.findByIdAndUpdate(
      req.params.candidateId,
      { status },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    return res.status(200).json(updatedCandidate);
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

const deleteOneCandidate = async (req, res) => {
  try {
    const foundCandidate = await Candidate.findById(req.params.candidateId);

    if (!foundCandidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }

    if (!foundCandidate.user.equals(req.user._id)) {
      return res.status(403).json({
        message: "You are not authorized to delete this candidate",
      });
    }

    await Candidate.findByIdAndDelete(req.params.candidateId);
    await JobVacancy.updateMany(
      { candidates: req.params.candidateId },
      { $pull: { candidates: req.params.candidateId } },
    );

    return res.sendStatus(204);
  } catch (err) {
    console.log(err);
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid candidate ID" });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createOneCandidate,
  getAllCandidates,
  getOneCandidate,
  updateOneCandidate,
  updateCandidateStatus,
  deleteOneCandidate,
  getMyCandidates,
};
