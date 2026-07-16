const mongoose = require("mongoose");

const cacheInfoSchema = new mongoose.Schema(
    {
        key: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },

        lastUpdated: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    },
);

module.exports = mongoose.model("CacheInfo", cacheInfoSchema);
