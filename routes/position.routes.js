const verifyToken = require("../middleware/verifyToken");
const isAllowed = require("../middleware/isAllowed");
const positionController = require("../controllers/position.controller");
const router = require("express").Router();

router.post("/", verifyToken, isAllowed, positionController.createOnePosition);

router.get("/", verifyToken, isAllowed, positionController.getAllPositions);

router.get(
  "/:positionId",
  verifyToken,
  isAllowed,
  positionController.getOnePosition,
);

router.put(
  "/:positionId",
  verifyToken,
  isAllowed,
  positionController.updateOnePosition,
);

module.exports = router;
