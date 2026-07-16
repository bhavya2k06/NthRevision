const express = require("express");
const guest = require("../middleware/guestMiddleware");
const {
    getSignup,
    getLogin,
    signup,
    login,
    logout,
} = require("../controllers/authController");

const router = express.Router();
const protect = require("../middleware/authMiddleware");
router.get("/me", protect, (req, res) => {
    res.json(req.user);
});
router.get("/signup", guest, getSignup);
router.post("/signup", signup);
router.get("/login", guest, getLogin);
router.post("/login", login);
router.post("/logout", logout);

module.exports = router;
