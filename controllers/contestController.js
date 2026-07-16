const Contest = require("../models/contest");
const { generateContestFromCF } = require("../services/codeforcesService");
const { ensureProblemCache } = require("../services/codeforcesCache");
const { updateContestStatus } = require("../services/submissionService");

const { finalizeContest } = require("../services/finalizeContest");

const getContestPage = async (req, res) => {
    try {
        const runningContest = await Contest.findOne({
            user: req.user._id,

            status: "Running",
        });

        if (runningContest) {
            // Always refresh accepted problems
            await updateContestStatus(
                runningContest,

                req.user.codeforcesHandle,
            );

            const endTime = new Date(
                runningContest.startedAt.getTime() +
                    runningContest.duration * 60 * 1000,
            );

            if (Date.now() >= endTime) {
                await finalizeContest(
                    runningContest,

                    req.user._id,
                );

                return res.redirect("/contest");
            }

            return res.render("contest/home", {
                pageState: "running",

                contest: runningContest,

                user: req.user,
            });
        }

        const generatedContest = await Contest.findOne({
            user: req.user._id,

            status: "Generated",
        });

        if (generatedContest) {
            return res.render("contest/home", {
                pageState: "generated",

                contest: generatedContest,

                user: req.user,
            });
        }

        return res.render("contest/home", {
            pageState: "generate",

            contest: null,

            user: req.user,
        });
    } catch (error) {
        console.log(error);

        return res.status(500).send(error.message);
    }
};

const generateContest = async (req, res) => {
    try {
        if (!req.user.cfVerified || !req.user.codeforcesHandle) {
            return res.redirect(
                "/profile?error=Please verify your Codeforces handle before generating a contest.",
            );
        }
        let {
            contestName,
            duration,
            problemCount,
            minRating,
            maxRating,
            topics,
        } = req.body;

        if (!topics) {
            topics = [];
        } else if (!Array.isArray(topics)) {
            topics = topics
                .split(",")
                .map((topic) => topic.trim())
                .filter((topic) => topic.length > 0);
        }

        const existingContest = await Contest.findOne({
            user: req.user._id,

            status: {
                $in: ["Generated", "Running"],
            },
        });

        if (existingContest) {
            return res.redirect("/contest");
        }

        await ensureProblemCache();

        const generatedProblems = await generateContestFromCF({
            minRating,
            maxRating,
            problemCount,
            topics,
        });

        await Contest.create({
            user: req.user._id,

            contestName: contestName || `Virtual Contest ${Date.now()}`,

            duration,

            status: "Generated",

            problems: generatedProblems,
        });

        return res.redirect("/contest");
    } catch (error) {
        console.log(error);

        return res.status(500).send(error.message);
    }
};

const startContest = async (req, res) => {
    try {
        if (!req.user.cfVerified || !req.user.codeforcesHandle) {
            return res.redirect(
                "/profile?error=Please verify your Codeforces handle before starting a contest.",
            );
        }
        const contest = await Contest.findById(req.params.id);

        if (!contest) {
            return res.status(404).send("Contest not found");
        }

        if (contest.user.toString() !== req.user._id.toString()) {
            return res.status(403).send("Unauthorized");
        }

        if (contest.status !== "Generated") {
            return res.redirect("/contest");
        }

        contest.status = "Running";

        contest.startedAt = new Date();

        await contest.save();

        return res.redirect(`/contest`);
    } catch (error) {
        console.log(error);

        return res.status(500).send(error.message);
    }
};

const getRunningContest = async (req, res) => {
    try {
        const contest = await Contest.findById(req.params.id);

        if (!contest) {
            return res.status(404).send("Contest not found");
        }

        if (contest.user.toString() !== req.user._id.toString()) {
            return res.status(403).send("Unauthorized");
        }

        if (contest.status !== "Running") {
            return res.redirect("/contest");
        }

        await updateContestStatus(
            contest,

            req.user.codeforcesHandle,
        );

        return res.render("contest/running", {
            contest,
        });
    } catch (error) {
        console.log(error);

        return res.status(500).send(error.message);
    }
};

const completeContest = async (req, res) => {
    try {
        const contest = await Contest.findOne({
            _id: req.params.id,

            user: req.user._id,
        });

        if (!contest) {
            return res.status(404).send("Contest not found");
        }

        if (contest.status !== "Running") {
            return res.redirect("/contest");
        }

        await updateContestStatus(
            contest,

            req.user.codeforcesHandle,
        );

        await finalizeContest(
            contest,

            req.user._id,
        );

        return res.redirect("/contest");
    } catch (error) {
        console.log(error);

        return res.status(500).send(error.message);
    }
};

const discardContest = async (req, res) => {
    try {
        const contest = await Contest.findById(req.params.id);

        if (!contest) {
            return res.redirect("/contest");
        }

        if (contest.user.toString() !== req.user._id.toString()) {
            return res.status(403).send("Unauthorized");
        }

        await Contest.findByIdAndDelete(contest._id);

        return res.redirect("/contest");
    } catch (error) {
        console.log(error);

        return res.status(500).send(error.message);
    }
};

module.exports = {
    getContestPage,
    generateContest,
    startContest,
    getRunningContest,
    completeContest,
    discardContest,
};
