const Employee = require("../models/Employee");
const PerformanceReview = require("../models/PerformanceReview");
const Request = require("../models/Request");

const getEmployeeStatistics = async (req, res) => {
  try {
    const totalEmployees = await Employee.countDocuments();

    const totalcurrentEmployees = await Employee.countDocuments({
      status: "active",
    });

    return res.status(200).json({
      totalEmployees: totalEmployees,
      totalcurrentEmployees: totalcurrentEmployees,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getRequestStatistics = async (req, res) => {
  try {
    const pendingRequests = await Request.countDocuments({
      status: "pending",
    });

    const approvedRequests = await Request.countDocuments({
      status: "approved",
    });

    const rejectedRequests = await Request.countDocuments({
      status: "rejected",
    });

    return res.status(200).json({
      pendingRequests: pendingRequests,
      approvedRequests: approvedRequests,
      rejectedRequests: rejectedRequests,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const getReviewStatistics = async (req, res) => {
  try {
    const lowReviews = await PerformanceReview.countDocuments({
      rating: { $lt: 3 },
    });

    const highReviews = await PerformanceReview.countDocuments({
      rating: { $gt: 3 },
    });

    return res.status(200).json({
      lowReviews: lowReviews,
      highReviews: highReviews,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  getEmployeeStatistics,
  getRequestStatistics,
  getReviewStatistics,
};
