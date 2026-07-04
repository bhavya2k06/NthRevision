const Contest = require("../models/contest");
const RatingHistory= require("../models/ratingHistory")
const getContestHistory = async (req, res) => {

    try {

        const contests = await Contest.find({

            user: req.user._id,

            status: "Completed"

        })
        .sort({

            endedAt: -1

        })
        .lean();

        const ratingHistory = await RatingHistory.find({

            user: req.user._id

        });

        const historyMap = {};

        ratingHistory.forEach(history => {

            historyMap[history.contest.toString()] = history;

        });

        contests.forEach(contest => {

            const history = historyMap[contest._id.toString()];

            contest.vpr = history ? history.vpr : "-";

            contest.newRating = history ? history.newRating : "-";

            contest.ratingChange = history ? history.ratingChange : 0;

            // ==========================
            // Average Solved Rating
            // ==========================

            const solvedProblems = contest.problems.filter(

                problem => problem.accepted

            );

            if (solvedProblems.length > 0) {

                contest.avgSolvedRating =

                    solvedProblems.reduce(

                        (sum, problem) => sum + problem.rating,

                        0

                    ) / solvedProblems.length;

            }

            else {

                contest.avgSolvedRating = 0;

            }

        });

        res.render("contest/history", {

            contests,

            user: req.user

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).send(err.message);

    }

};

const getContestDetails = async (req, res) => {

    try {

        const contest = await Contest.findById(req.params.id).lean();

        if (!contest)
            return res.status(404).send("Contest not found");

        if (contest.user.toString() !== req.user._id.toString())
            return res.status(403).send("Unauthorized");

        const history = await RatingHistory.findOne({

            contest: contest._id,

            user: req.user._id

        });

        contest.ratingChange = history ? history.ratingChange : 0;

        contest.newRating = history ? history.newRating : "-";

        contest.vpr = history ? history.vpr : "-";

        const solved = contest.problems.filter(

            p => p.accepted

        );

        contest.avgSolvedRating =

            solved.length

                ? solved.reduce(

                    (sum, p) => sum + p.rating,

                    0

                ) / solved.length

                : 0;

        res.render("contest/historyDetails", {

            contest,

            user: req.user

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).send(err.message);

    }

};
module.exports = {

    getContestHistory,
    getContestDetails

};