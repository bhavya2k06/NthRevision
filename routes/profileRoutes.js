const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getProfilePage,
    validateCodeforcesHandle,
} = require("../controllers/profileController");

router.use(protect);

router.get("/", getProfilePage);
router.post("/validate", validateCodeforcesHandle);

module.exports = router;
