const verifyToken = require("../middleware/verifyToken");
const isAllowed = require("../middleware/isAllowed");
const dashboardController = require("../controllers/dashboard.controller");
const router = require("express").Router();

router.get(
  "/employees-statistics",
  verifyToken,
  isAllowed,
  dashboardController.getEmployeeStatistics,
);

router.get(
  "/requests-statistics",
  verifyToken,
  isAllowed,
  dashboardController.getRequestStatistics,
);

router.get(
  "/reviews-statistics",
  verifyToken,
  isAllowed,
  dashboardController.getReviewStatistics,
);

module.exports = router;
