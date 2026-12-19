const verifyToken = require("../middleware/verifyToken");
const isAllowed = require("../middleware/isAllowed");
const preformanceReviewController = require("../controllers/performanceReview.controller");
const router = require("express").Router();

router.post(
  "/",
  verifyToken,
  isAllowed,
  preformanceReviewController.createOneReview,
);

router.get(
  "/",
  verifyToken,
  isAllowed,
  preformanceReviewController.getAllReviews,
);

router.get(
  "/my-reviews",
  verifyToken,
  preformanceReviewController.getMyReviews,
);

router.get("/:reviewId", verifyToken, preformanceReviewController.getOneReview);

router.put(
  "/:reviewId",
  verifyToken,
  isAllowed,
  preformanceReviewController.updateOneReview,
);

router.delete(
  "/:reviewId",
  verifyToken,
  isAllowed,
  preformanceReviewController.deleteOneReview,
);

module.exports = router;
