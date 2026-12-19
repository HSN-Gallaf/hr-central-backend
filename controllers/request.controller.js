const Request = require("../models/Request");
const User = require("../models/User");

const createOneRequest = async (req, res) => {
  try {
    const { requestType, description, attachment } = req.body;

    if (!requestType || !description)
      return res
        .status(400)
        .json({ message: "Request type and description is required" });

    const foundUser = await User.findOne({ _id: req.user._id });

    if (!foundUser)
      return res.status(404).json({ message: "User account not found" });

    const createdRequest = await Request.create({
      requestType: requestType,
      description: description,
      attachment: attachment,
      employee: foundUser.employee,
    });

    return res.status(201).json(createdRequest);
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

const getAllRequests = async (req, res) => {
  try {
    const allRequests = await Request.find().populate(["employee", "reviewer"]);

    return res.status(200).json(allRequests);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getMyRequests = async (req, res) => {
  try {
    const foundUser = await User.findOne({ _id: req.user._id });

    if (!foundUser)
      return res.status(404).json({ message: "User account not found" });

    const myRequests = await Request.find({
      employee: foundUser.employee,
    }).populate(["employee", "reviewer"]);

    return res.status(200).json(myRequests);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getOneRequest = async (req, res) => {
  try {
    const foundRequest = await Request.findById(req.params.requestId).populate([
      "employee",
      "reviewer",
    ]);

    if (!foundRequest)
      return res.status(404).json({ message: "Request not found" });

    return res.status(200).json(foundRequest);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const updateOneRequest = async (req, res) => {
  try {
    const foundRequest = await Request.findById(req.params.requestId);

    if (!foundRequest)
      return res.status(404).json({ message: "Request not found" });

    const foundUser = await User.findOne({ _id: req.user._id });

    if (!foundUser)
      return res.status(404).json({ message: "User account not found" });

    if (!foundRequest.employee.equals(foundUser.employee))
      return res
        .status(404)
        .json({ message: "You are not authorize to update this request" });

    const { requestType, description, attachment } = req.body;

    const updatedRequest = await Request.findByIdAndUpdate(
      req.params.requestId,
      {
        requestType: requestType,
        description: description,
        attachment: attachment,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    return res.status(200).json(updatedRequest);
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

const reviewRequest = async (req, res) => {
  try {
    const foundRequest = await Request.findById(req.params.requestId);

    if (!foundRequest)
      return res.status(404).json({ message: "Request not found" });

    const { status, reviewComment } = req.body;

    const updatedRequest = await Request.findByIdAndUpdate(
      req.params.requestId,
      {
        status: status,
        reviewer: req.user._id,
        reviewComment: reviewComment,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    return res.status(200).json(updatedRequest);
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
module.exports = {
  createOneRequest,
  getAllRequests,
  getMyRequests,
  getOneRequest,
  updateOneRequest,
  reviewRequest,
};
