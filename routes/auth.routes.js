const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const isAllowed = require("../middleware/isAllowed");
const authController = require("../controllers/auth.controller");

router.post("/sign-up", isAllowed, authController.signUp);

router.post("/sign-in", authController.signIn);

router.get("/me", verifyToken, authController.verifyUser);

router.put("/activate", authController.resetPassword);

module.exports = router;
