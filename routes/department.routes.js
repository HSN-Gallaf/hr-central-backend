const verifyToken = require("../middleware/verifyToken");
const isAllowed = require("../middleware/isAllowed");
const departmentController = require("../controllers/department.controller");
const router = require("express").Router();

router.post(
  "/",
  verifyToken,
  isAllowed,
  departmentController.createOneDepartment,
);

router.get(
  "/managers",
  verifyToken,
  isAllowed,
  departmentController.getAllManagers,
);

router.get("/", verifyToken, isAllowed, departmentController.getAllDepartments);

router.get(
  "/:departmentId",
  verifyToken,
  isAllowed,
  departmentController.getOneDepartment,
);

router.put(
  "/:departmentId",
  verifyToken,
  isAllowed,
  departmentController.updateOneDepartment,
);

module.exports = router;
