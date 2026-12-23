const Interview = require("../models/Interview");
const Candidate = require("../models/Candidate");
const User = require("../models/User");
const JobVacancy = require("../models/JobVacancy");

const createOneInterview = async (req, res) => {
  try {
    const {
      candidate,
      interviewer,
      jobVacancy,
      date,
      interviewType,
      location,
      status,
      feedback,
    } = req.body;

    if (!candidate || !interviewer || !jobVacancy || !date) {
      return res.status(400).json({
        message: "Candidate, interviewer, jobVacancy, and date are required",
      });
    }

    const foundCandidate = await Candidate.findById(candidate);
    if (!foundCandidate)
      return res.status(404).json({ message: "Candidate not found" });

    const foundInterviewer = await User.findById(interviewer);
    if (!foundInterviewer)
      return res.status(404).json({ message: "Interviewer not found" });

    const foundVacancy = await JobVacancy.findById(jobVacancy);
    if (!foundVacancy)
      return res.status(404).json({ message: "Job vacancy not found" });

    const createdInterview = await Interview.create({
      candidate,
      interviewer,
      jobVacancy,
      date,
      interviewType,
      location,
      status,
      feedback,
    });

    return res.status(201).json(createdInterview);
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

const getAllInterviews = async (req, res) => {
  try {
    const allInterviews = await Interview.find().populate([
      "candidate",
      "interviewer",
      "jobVacancy",
    ]);

    return res.status(200).json(allInterviews);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getOneInterview = async (req, res) => {
  try {
    const foundInterview = await Interview.findById(
      req.params.interviewId,
    ).populate(["candidate", "interviewer", "jobVacancy"]);

    if (!foundInterview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    return res.status(200).json(foundInterview);
  } catch (err) {
    console.log(err);
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid interview ID" });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const updateOneInterview = async (req, res) => {
  try {
    const foundInterview = await Interview.findById(req.params.interviewId);

    if (!foundInterview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    const {
      candidate,
      interviewer,
      jobVacancy,
      date,
      interviewType,
      location,
      status,
      feedback,
    } = req.body;

    if (candidate) {
      const foundCandidate = await Candidate.findById(candidate);
      if (!foundCandidate)
        return res.status(404).json({ message: "Candidate not found" });
    }

    if (interviewer) {
      const foundInterviewer = await User.findById(interviewer);
      if (!foundInterviewer)
        return res.status(404).json({ message: "Interviewer not found" });
    }

    if (jobVacancy) {
      const foundVacancy = await JobVacancy.findById(jobVacancy);
      if (!foundVacancy)
        return res.status(404).json({ message: "Job vacancy not found" });
    }

    const updatedInterview = await Interview.findByIdAndUpdate(
      req.params.interviewId,
      {
        candidate,
        interviewer,
        jobVacancy,
        date,
        interviewType,
        location,
        status,
        feedback,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    return res.status(200).json(updatedInterview);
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

const deleteOneInterview = async (req, res) => {
  try {
    const deletedInterview = await Interview.findByIdAndDelete(
      req.params.interviewId,
    );

    if (!deletedInterview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    return res.sendStatus(204);
  } catch (err) {
    console.log(err);
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid interview ID" });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getMyInterviews = async (req, res) => {
  try {
    if (req.user.role !== "job-seeker")
      return res
        .status(403)
        .json({ message: "You are not authorized to access this page" });

    const candidate = await Candidate.findOne({
      user: req.user._id,
    });

    if (!candidate) res.status(404).json({ message: "Candidate not found" });

    const myInterviews = await Interview.find({
      candidate: candidate._id,
    }).populate(["candidate", "interviewer", "jobVacancy"]);

    return res.status(200).json(myInterviews);
  } catch (err) {
    console.log(err);
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid interview ID" });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createOneInterview,
  getAllInterviews,
  getOneInterview,
  updateOneInterview,
  deleteOneInterview,
  getMyInterviews,
};
