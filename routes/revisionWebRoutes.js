const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getRevisionHome,
    deleteRevisionSheet,
    getRevisionDetails,
    deleteProblem,
    createRevisionSheet,
    addProblemManually,
    updateHint,
} = require("../controllers/revisionController");
router.use(protect);
router.get("/", getRevisionHome);
router.post("/", createRevisionSheet);
router.get("/:id", getRevisionDetails);
router.delete("/:id", deleteRevisionSheet);
router.post("/:sheetId/problem/manual", addProblemManually);
router.delete("/:sheetId/problem/:problemId", deleteProblem);
router.patch("/:sheetId/problem/:problemId/hint", updateHint);
module.exports = router;
