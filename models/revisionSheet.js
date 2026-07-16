const mongoose = require("mongoose");

const revisionProblemSchema = new mongoose.Schema({
    platform: {
        type: String,
        required: true,
    },

    title: {
        type: String,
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

    hint: {
        type: String,
        default: "",
    },
});

const revisionSheetSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,

            ref: "User",

            required: true,
        },

        name: {
            type: String,

            required: true,

            trim: true,
        },

        problems: {
            type: [revisionProblemSchema],

            default: [],
        },
    },
    {
        timestamps: true,
    },
);

module.exports = mongoose.model("RevisionSheet", revisionSheetSchema);
