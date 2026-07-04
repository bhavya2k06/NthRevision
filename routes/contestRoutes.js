const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {

    getContestPage,
    generateContest,
    startContest,
    getRunningContest,
    completeContest,
    discardContest

} = require("../controllers/contestController");

router.use(protect);

const {
    getContestHistory,
    getContestDetails
} = require("../controllers/HistoryController");
router.get("/", getContestPage);
router.get("/history", getContestHistory);

router.get("/history/:id", getContestDetails);

router.post("/generate", generateContest);

router.post("/start/:id", startContest);



router.post("/complete/:id", completeContest);

router.post("/discard/:id", discardContest);
router.get("/:id", getRunningContest);

module.exports = router;