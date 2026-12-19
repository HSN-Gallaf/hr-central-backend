const verifyToken = require("../middleware/verifyToken");
const isAllowed = require("../middleware/isAllowed");
const requestController = require("../controllers/request.controller");
const router = require("express").Router();

router.post("/", verifyToken, requestController.createOneRequest);

router.get("/", isAllowed, verifyToken, requestController.getAllRequests);

router.get("/my-requests", verifyToken, requestController.getMyRequests);

router.get("/:requestId", verifyToken, requestController.getOneRequest);

router.put("/:requestId", verifyToken, requestController.updateOneRequest);

router.post(
  "/:requestId/review",
  isAllowed,
  verifyToken,
  requestController.reviewRequest,
);

module.exports = router;
