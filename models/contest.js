const mongoose = require("mongoose");

const problemSchema = new mongoose.Schema(
    {
        contestId: {
            type: Number,
            required: true,
        },

        index: {
            type: String,
            required: true,
        },

        name: {
            type: String,
            required: true,
        },

        rating: {
            type: Number,
            required: true,
        },

        url: {
            type: String,
            required: true,
        },

        tags: [
            {
                type: String,
            },
        ],

        accepted: {
            type: Boolean,
            default: false,
        },

        acceptedAt: {
            type: Date,
            default: null,
        },
    },
    { _id: false },
);

const contestSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        contestName: {
            type: String,
            required: true,
        },

        duration: {
            type: Number,
            required: true,
        },

        status: {
            type: String,
            enum: ["Generated", "Running", "Completed", "Discarded"],
            default: "Generated",
        },

        startedAt: {
            type: Date,
            default: null,
        },

        endedAt: {
            type: Date,
            default: null,
        },

        problems: [problemSchema],

        vpr: {
            type: Number,

            default: 0,
        },
    },
    {
        timestamps: true,
    },
);

module.exports = mongoose.model("Contest", contestSchema);
