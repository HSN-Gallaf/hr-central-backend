const verifyToken = require("../middleware/verifyToken");
const isAllowed = require("../middleware/isAllowed");
const employeeController = require("../controllers/employee.controller");
const router = require("express").Router();

router.post("/", verifyToken, isAllowed, employeeController.createOneEmployee);

router.get("/", verifyToken, isAllowed, employeeController.getAllEmployees);

router.get(
  "/:employeeId",
  verifyToken,
  isAllowed,
  employeeController.getOneEmployee,
);

// View Specific department and search input

// Edit Employee
router.put(
  "/:employeeId",
  verifyToken,
  isAllowed,
  employeeController.updateOneEmployee,
);

module.exports = router;
