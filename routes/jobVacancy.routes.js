const verifyToken = require("../middleware/verifyToken");
const isAllowed = require("../middleware/isAllowed");
const jobVacancyController = require("../controllers/jobVacancy.controller");
const router = require("express").Router();

router.post("/", verifyToken, isAllowed, jobVacancyController.createOneVacancy);

router.get("/", verifyToken, jobVacancyController.getAllVacancies);

router.get("/:vacancyId", verifyToken, jobVacancyController.getOneVacancy);

router.put(
  "/:vacancyId",
  verifyToken,
  isAllowed,
  jobVacancyController.updateOneVacancy,
);

router.delete(
  "/:vacancyId",
  verifyToken,
  isAllowed,
  jobVacancyController.deleteOneVacancy,
);

router.get(
  "/:vacancyId/candidates",
  verifyToken,
  isAllowed,
  jobVacancyController.getVacancyCandidates,
);

module.exports = router;
