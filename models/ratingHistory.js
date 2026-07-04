const mongoose = require("mongoose");

const ratingHistorySchema = new mongoose.Schema(

    {

        user: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "User",

            required: true

        },

        contest: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "Contest",

            required: true

        },

        oldRating: {

            type: Number,

            required: true

        },

        newRating: {

            type: Number,

            required: true

        },

        ratingChange: {

            type: Number,

            required: true

        },

        vpr: {

            type: Number,

            required: true

        }

    },

    {

        timestamps: true

    }

);

module.exports = mongoose.model(

    "RatingHistory",

    ratingHistorySchema

);