const verifyToken = require("../middleware/verifyToken");
const isAllowed = require("../middleware/isAllowed");
const candidateController = require("../controllers/candidate.controller");
const router = require("express").Router();

router.post("/", verifyToken, candidateController.createOneCandidate);

router.get("/", verifyToken, isAllowed, candidateController.getAllCandidates);

router.get("/my-candidates", verifyToken, candidateController.getMyCandidates);

router.get(
  "/:candidateId",
  verifyToken,
  isAllowed,
  candidateController.getOneCandidate,
);

router.put(
  "/:candidateId",
  verifyToken,
  candidateController.updateOneCandidate,
);

router.put(
  "/:candidateId/status",
  verifyToken,
  isAllowed,
  candidateController.updateCandidateStatus,
);

router.delete(
  "/:candidateId",
  verifyToken,
  candidateController.deleteOneCandidate,
);

module.exports = router;
