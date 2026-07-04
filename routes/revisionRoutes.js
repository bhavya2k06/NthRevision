const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getRevisionSheets,
    createRevisionSheet,
    addProblemToSheet,
    addProblemManually
} = require("../controllers/revisionController");

router.use(protect);

router.get("/", getRevisionSheets);

router.post("/", createRevisionSheet);

router.post("/:sheetId/problem", addProblemToSheet);
router.post("/:sheetId/problem/manual",protect,addProblemManually);
module.exports = router;