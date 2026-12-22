const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const authController = require("../controllers/auth.controller");

router.post("/sign-up", authController.signUp);

router.post("/sign-in", authController.signIn);

router.get("/me", verifyToken, authController.verifyUser);

router.put("/activate", authController.resetPassword);

router.get("/users", verifyToken, authController.getAllUsers);

module.exports = router;
