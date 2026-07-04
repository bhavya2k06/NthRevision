const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(

    {

        username: {

            type: String,

            required: true,

            trim: true,

            minlength: 3,

            maxlength: 30

        },

        email: {

            type: String,

            required: true,

            unique: true,

            lowercase: true,

            trim: true

        },

        password: {

            type: String,

            required: true,

            minlength: 6

        },

        codeforcesHandle: {

            type: String,

            default: ""

        },

        cfVerified: {

            type: Boolean,

            default: false

        },

        virtualRating: {

            type: Number,

            default: 800

        },

        highestVirtualRating: {

            type: Number,

            default: 800

        }

    },

    {

        timestamps: true

    }

);

module.exports = mongoose.model("User", userSchema);