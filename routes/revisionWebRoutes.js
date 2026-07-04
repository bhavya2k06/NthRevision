const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getRevisionHome,
    deleteRevisionSheet,
    getRevisionDetails,
    deleteProblem,
    createRevisionSheet,
    addProblemManually
} = require("../controllers/revisionController");

router.use(protect);

router.get("/", getRevisionHome);

router.post("/", createRevisionSheet);

router.get("/:id", getRevisionDetails);

router.post("/:id/delete", deleteRevisionSheet);

router.post(
    "/:sheetId/problem/:problemId/delete",
    deleteProblem
);

router.post(
    "/:sheetId/problem/manual",
    addProblemManually
);

module.exports = router;