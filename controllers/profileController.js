
const axios = require("axios");
const User = require("../models/User");
const Contest = require("../models/contest");
const RatingHistory = require("../models/ratingHistory");
const getProfilePage = async (req, res) => {

    try {
        const contestsPlayed = await Contest.countDocuments({

            user: req.user._id,

            status: "Completed"

        });

        const solvedProblems = await Contest.aggregate([

            {

                $match: {

                    user: req.user._id,

                    status: "Completed"

                }

            },

            {

                $unwind: "$problems"

            },

            {

                $match: {

                    "problems.accepted": true

                }

            },

            {

                $count: "count"

            }

        ]);

        const ratingHistory = await RatingHistory.find({

            user: req.user._id

        }).sort({

            createdAt: 1

        });

        let chartLabels = ["Start"];

        let chartRatings = [800];

        ratingHistory.forEach((history, index) => {

            chartLabels.push(`Contest ${index + 1}`);

            chartRatings.push(history.newRating);

        });

        res.render(

            "profile/home",

            {

                user: req.user,

                contestsPlayed,

                solvedProblems:

                    solvedProblems.length

                        ? solvedProblems[0].count

                        : 0,

                chartLabels,

                chartRatings,

                success: req.query.success || null,

                error: req.query.error || null

            }

        );

    }

    catch (error) {

        console.log(error);

        res.status(500).send(error.message);

    }

};
const validateCodeforcesHandle = async (req, res) => {

    try {

        const { handle } = req.body;

        if (!handle || !handle.trim()) {

            return res.redirect("/profile");

        }
      
        const response = await axios.get(

            `https://codeforces.com/api/user.info?handles=${handle}`

        );

        if (response.data.status !== "OK") {

            return res.redirect("/profile");

        }

        await User.findByIdAndUpdate(

            req.user._id,

            {

                codeforcesHandle: handle.trim(),

                cfVerified: true

            }

        );

        return res.redirect("/profile?success=verified");

    }

    catch (error) {

        await User.findByIdAndUpdate(

            req.user._id,

            {

                cfVerified: false,

                codeforcesHandle: ""

            }

        );

        return res.redirect("/profile?error=invalid");

    }

};

module.exports = {

    getProfilePage,
    validateCodeforcesHandle

};