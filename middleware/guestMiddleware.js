const jwt = require("jsonwebtoken");

const guest = (req, res, next) => {

    const token = req.cookies.token;

    if (!token) {
        return next();
    }

    try {

        jwt.verify(token, process.env.JWT_SECRET);

        return res.redirect("/contest");

    } catch (error) {

        return next();

    }

};

module.exports = guest;