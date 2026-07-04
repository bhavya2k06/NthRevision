const User = require("../models/User");
const RatingHistory = require("../models/ratingHistory");

const {

    calculateVPR,

    updateVirtualRating

} = require("./ratingService");

const finalizeContest = async (contest, userId) => {

    const user = await User.findById(userId);

    if (!user) {

        throw new Error("User not found");

    }

    // ==========================
    // Calculate Contest VPR
    // ==========================

    const {

        vpr

    } = calculateVPR(contest);

    contest.vpr = vpr;

    // ==========================
    // Update User Rating
    // ==========================

    const oldRating = user.virtualRating;

    const {

        newRating,

        ratingChange

    } = updateVirtualRating(

        oldRating,

        vpr

    );

    user.virtualRating = newRating;

    if (

        newRating >

        user.highestVirtualRating

    ) {

        user.highestVirtualRating = newRating;

    }

   

    await user.save();

    // ==========================
    // Rating History
    // ==========================

    await RatingHistory.create({

        user: user._id,

        contest: contest._id,

        oldRating,

        newRating,

        ratingChange,

        vpr

    });

    // ==========================
    // Contest
    // ==========================

    contest.status = "Completed";

    contest.endedAt = new Date();

    await contest.save();

};

module.exports = {

    finalizeContest

};