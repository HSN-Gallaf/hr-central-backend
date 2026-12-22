const verifyToken = require("../middleware/verifyToken");
const isAllowed = require("../middleware/isAllowed");
const interviewController = require("../controllers/interview.controller");
const router = require("express").Router();

router.post(
  "/",
  verifyToken,
  isAllowed,
  interviewController.createOneInterview,
);

router.get("/", verifyToken, isAllowed, interviewController.getAllInterviews);

router.get(
  "/:interviewId",
  verifyToken,
  isAllowed,
  interviewController.getOneInterview,
);

router.put(
  "/:interviewId",
  verifyToken,
  isAllowed,
  interviewController.updateOneInterview,
);

router.delete(
  "/:interviewId",
  verifyToken,
  isAllowed,
  interviewController.deleteOneInterview,
);

module.exports = router;
