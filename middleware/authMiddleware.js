const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {

    try {

        let token = req.cookies.token;

        if (!token && req.headers.authorization?.startsWith("Bearer ")) {

            token = req.headers.authorization.split(" ")[1];

        }

        if (!token) {

            if (req.originalUrl.startsWith("/api")) {

                return res.status(401).json({

                    message: "Unauthorized"

                });

            }

            return res.redirect("/auth/login");

        }

        const decoded = jwt.verify(

            token,

            process.env.JWT_SECRET

        );

        const user = await User.findById(decoded.id);

        if (!user) {

            if (req.originalUrl.startsWith("/api")) {

                return res.status(401).json({

                    message: "Unauthorized"

                });

            }

            return res.redirect("/auth/login");

        }

        req.user = user;

        next();

    }

    catch (error) {

        if (req.originalUrl.startsWith("/api")) {

            return res.status(401).json({

                message: "Unauthorized"

            });

        }

        return res.redirect("/auth/login");

    }

};

module.exports = protect;