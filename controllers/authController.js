const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

const getSignup = (req, res) => {
    res.render("auth/signup", { error: null });
};

const getLogin = (req, res) => {
    res.render("auth/login", { error: null });
};

const signup = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).render("auth/signup", {
                error: "Please fill all fields"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).render("auth/signup", {
                error: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            username,
            email,
            password: hashedPassword
        });

        const token = generateToken(user._id);

        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
            sameSite: "lax",
            secure: false // change to process.env.NODE_ENV === "production" later
        });

        return res.redirect("/contest");

    } catch (error) {
        return res.status(500).render("auth/signup", {
            error: error.message
        });
    }
};

const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            if (req.originalUrl.startsWith("/api")) {

                return res.status(400).json({

                    message: "Please fill all fields"

                });

            }

            return res.status(400).render("auth/login", {

                error: "Please fill all fields"

            });

        }

        const user = await User.findOne({ email });

        if (!user) {

            if (req.originalUrl.startsWith("/api")) {

                return res.status(400).json({

                    message: "User not found"

                });

            }

            return res.status(400).render("auth/login", {

                error: "User not found"

            });

        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {

            if (req.originalUrl.startsWith("/api")) {

                return res.status(400).json({

                    message: "Invalid password"

                });

            }

            return res.status(400).render("auth/login", {

                error: "Invalid password"

            });

        }

        const token = generateToken(user._id);

        if (req.originalUrl.startsWith("/api")) {

            return res.json({

                token,

                user: {

                    id: user._id,

                    username: user.username,

                    email: user.email

                }

            });

        }

        res.cookie("token", token, {

            httpOnly: true,

            maxAge: 7 * 24 * 60 * 60 * 1000,

            sameSite: "lax",

            secure: false

        });

        return res.redirect("/contest");

    }

    catch (error) {

        if (req.originalUrl.startsWith("/api")) {

            return res.status(500).json({

                message: error.message

            });

        }

        return res.status(500).render("auth/login", {

            error: error.message

        });

    }

};

const logout = (req, res) => {
    res.clearCookie("token");
    return res.redirect("/auth/login");
};

module.exports = {
    getSignup,
    getLogin,
    signup,
    login,
    logout
};