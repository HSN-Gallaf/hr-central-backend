const verifyToken = require("../middleware/verifyToken");
const isAllowed = require("../middleware/isAllowed");
const jobVacancyController = require("../controllers/jobVacancy.controller");
const router = require("express").Router();

router.post("/", verifyToken, isAllowed, jobVacancyController.createOneVacancy);

router.get("/", verifyToken, isAllowed, jobVacancyController.getAllVacancies);

router.get(
  "/:vacancyId",
  verifyToken,
  isAllowed,
  jobVacancyController.getOneVacancy,
);

router.put(
  "/:vacancyId",
  verifyToken,
  isAllowed,
  jobVacancyController.updateOneVacancys,
);

router.delete(
  "/:vacancyId",
  verifyToken,
  isAllowed,
  jobVacancyController.deleteOneVacancy,
);

module.exports = router;
