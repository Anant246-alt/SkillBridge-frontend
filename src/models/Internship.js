
const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Internship title is required"],
            trim: true,
            minlength: [2, "Title must contain at least 2 characters"]
        },

        company: {
            type: String,
            required: [true, "Company name is required"],
            trim: true,
            minlength: [2, "Company name must contain at least 2 characters"]
        },

        location: {
            type: String,
            required: [true, "Location is required"],
            trim: true
        },

        duration: {
            type: String,
            required: [true, "Duration is required"],
            trim: true
        },

        type: {
            type: String,
            required: [true, "Internship type is required"],
            trim: true
        }
    },
    {
        timestamps: true
    }
);

const Internship = mongoose.model("Internship", internshipSchema);

module.exports = Internship;
