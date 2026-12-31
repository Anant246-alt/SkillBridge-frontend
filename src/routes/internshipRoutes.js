
const express = require("express");
const mongoose = require("mongoose");
const Internship = require("../models/Internship");

const router = express.Router();

// Validate internship input
const validateInternship = (req, res, next) => {
    const { title, company, location, duration, type } = req.body;

    const fields = { title, company, location, duration, type };

    for (const [field, value] of Object.entries(fields)) {
        if (typeof value !== "string" || !value.trim()) {
            return res.status(400).json({
                success: false,
                message: `${field} is required and must be a non-empty string.`
            });
        }
    }

    if (title.trim().length < 2 || company.trim().length < 2) {
        return res.status(400).json({
            success: false,
            message: "Title and company must contain at least 2 characters."
        });
    }

    next();
};

// GET - Retrieve all internships
router.get("/", async (req, res) => {
    try {
        const internships = await Internship.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: internships.length,
            data: internships
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve internships."
        });
    }
});

// POST - Create a new internship
router.post("/", validateInternship, async (req, res) => {
    try {
        const internship = await Internship.create({
            title: req.body.title.trim(),
            company: req.body.company.trim(),
            location: req.body.location.trim(),
            duration: req.body.duration.trim(),
            type: req.body.type.trim()
        });

        res.status(201).json({
            success: true,
            message: "Internship added successfully.",
            data: internship
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// PUT - Update an existing internship
router.put("/:id", validateInternship, async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid internship ID."
            });
        }

        const internship = await Internship.findByIdAndUpdate(
            id,
            {
                title: req.body.title.trim(),
                company: req.body.company.trim(),
                location: req.body.location.trim(),
                duration: req.body.duration.trim(),
                type: req.body.type.trim()
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!internship) {
            return res.status(404).json({
                success: false,
                message: "Internship not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Internship updated successfully.",
            data: internship
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// DELETE - Remove an internship
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid internship ID."
            });
        }

        const internship = await Internship.findByIdAndDelete(id);

        if (!internship) {
            return res.status(404).json({
                success: false,
                message: "Internship not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Internship deleted successfully.",
            data: internship
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete internship."
        });
    }
});

module.exports = router;
