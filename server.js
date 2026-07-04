const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const revisionRoutes = require("./routes/revisionRoutes");
const authRoutes = require("./routes/authRoutes");
const contestRoutes = require("./routes/contestRoutes");
const protect = require("./middleware/authMiddleware");
const revisionWebRoutes = require("./routes/revisionWebRoutes");
const { ensureProblemCache } = require("./services/codeforcesCache");
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
const profileRoutes = require("./routes/profileRoutes");
app.use((req, res, next) => {
    res.set(
        "Cache-Control",
        "no-store, no-cache, must-revalidate, private"
    );
    next();
});
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/revision-sheet", revisionRoutes);
app.use("/revision", revisionWebRoutes);
app.use("/auth", authRoutes);

app.use("/api/auth", authRoutes);

app.use("/contest", contestRoutes);
app.use("/profile", profileRoutes);
app.get("/", (req, res) => {

    res.render("home");

});

// Dummy Protected Page
app.use((req, res, next) => {

    res.setHeader(
        "Cache-Control",
        "no-store, no-cache, must-revalidate, private"
    );

    res.setHeader("Pragma", "no-cache");

    res.setHeader("Expires", "0");

    next();

});
// =========================
// Start Server
// =========================

async function startServer() {

    try {

        await connectDB();

        await ensureProblemCache();

        app.listen(PORT, () => {

            console.log(`Server running on port ${PORT}`);

        });

    }

    catch (error) {

        console.log(error);

        process.exit(1);

    }

}

startServer();