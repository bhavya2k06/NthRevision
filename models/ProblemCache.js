const mongoose = require("mongoose");

const problemCacheSchema = new mongoose.Schema(
    {
        contestId: {
            type: Number,
            required: true,
            index: true,
        },

        index: {
            type: String,
            required: true,
        },

        name: {
            type: String,
            required: true,
            trim: true,
        },

        rating: {
            type: Number,
            required: true,
            index: true,
        },

        tags: [
            {
                type: String,
            },
        ],
    },
    {
        timestamps: true,
    },
);

// Every Codeforces problem is unique
problemCacheSchema.index(
    {
        contestId: 1,
        index: 1,
    },
    {
        unique: true,
    },
);

// Used while filtering contests
problemCacheSchema.index({
    rating: 1,
    tags: 1,
});

module.exports = mongoose.model("ProblemCache", problemCacheSchema);
