const PerformanceReview = require("../models/PerformanceReview");
const User = require("../models/User");
const Employee = require("../models/Employee");

const createOneReview = async (req, res) => {
  try {
    const {
      employee,
      reviewFrom,
      reviewEnd,
      rating,
      strengths,
      weaknesses,
      comments,
    } = req.body;

    if (!employee || !reviewFrom || !reviewEnd || !rating)
      return res.status(400).json({
        message: "Employee, review from, review end, and rating are required",
      });

    const foundEmployee = await Employee.findOne({ _id: employee });

    if (!foundEmployee)
      return res.status(404).json({ message: "Employee not found" });

    const createdReview = await PerformanceReview.create({
      employee: employee,
      reviewer: req.user._id,
      reviewFrom: reviewFrom,
      reviewEnd: reviewEnd,
      rating: rating,
      strengths: strengths,
      weaknesses: weaknesses,
      comments: comments,
    });

    return res.status(201).json(createdReview);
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

const getAllReviews = async (req, res) => {
  try {
    const allReviews = await PerformanceReview.find().populate([
      "employee",
      "reviewer",
    ]);

    return res.status(200).json(allReviews);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getMyReviews = async (req, res) => {
  try {
    const foundUser = await User.findOne({ _id: req.user._id });

    if (!foundUser)
      return res.status(404).json({ message: "User account not found" });

    const myReviews = await PerformanceReview.find({
      employee: foundUser.employee,
    }).populate(["employee", "reviewer"]);

    return res.status(200).json(myReviews);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getOneReview = async (req, res) => {
  try {
    const foundReview = await PerformanceReview.findById(
      req.params.reviewId,
    ).populate(["employee", "reviewer"]);

    if (!foundReview)
      return res.status(404).json({ message: "Review not found" });

    return res.status(200).json(foundReview);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const updateOneReview = async (req, res) => {
  try {
    const foundReview = await PerformanceReview.findById(req.params.reviewId);

    if (!foundReview)
      return res.status(404).json({ message: "Review not found" });

    const {
      employee,
      reviewFrom,
      reviewEnd,
      rating,
      strengths,
      weaknesses,
      comments,
    } = req.body;

    if (!employee || !reviewFrom || !reviewEnd || !rating)
      return res.status(400).json({
        message: "Employee, review from, review end, and rating are required",
      });

    const foundEmployee = await Employee.findOne({ _id: employee });

    if (!foundEmployee)
      return res.status(404).json({ message: "Employee not found" });

    const updatedReview = await PerformanceReview.findByIdAndUpdate(
      req.params.reviewId,
      {
        employee: employee,
        reviewFrom: reviewFrom,
        reviewEnd: reviewEnd,
        rating: rating,
        strengths: strengths,
        weaknesses: weaknesses,
        comments: comments,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    return res.status(200).json(updatedReview);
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

const deleteOneReview = async (req, res) => {
  try {
    const foundReview = await PerformanceReview.findById(req.params.reviewId);

    if (!foundReview)
      return res.status(404).json({ message: "Review not found" });

    await PerformanceReview.findByIdAndDelete(req.params.reviewId);

    return res.sendStatus(204);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createOneReview,
  getAllReviews,
  getMyReviews,
  getOneReview,
  updateOneReview,
  deleteOneReview,
};
