
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Temporary internship data
const internships = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "Google",
    location: "Remote",
    duration: "3 Months",
    type: "Internship"
  },
  {
    id: 2,
    title: "Backend Developer Intern",
    company: "Microsoft",
    location: "Mumbai",
    duration: "6 Months",
    type: "Internship"
  },
  {
    id: 3,
    title: "UI/UX Designer Intern",
    company: "Adobe",
    location: "Remote",
    duration: "3 Months",
    type: "Internship"
  }
];

// GET API - Fetch all internships
app.get("/api/internships", (req, res) => {
  res.status(200).json({
    success: true,
    count: internships.length,
    data: internships
  });
});

// POST API - Add a new internship
app.post("/api/internships", (req, res) => {

    const { title, company, location, duration, type } = req.body;

    // Validate required fields
    if (!title || !company || !location || !duration || !type) {
        return res.status(400).json({
            success: false,
            message: "Please provide all internship details."
        });
    }

    // Create a new internship
    const newInternship = {
        id: internships.length > 0
            ? Math.max(...internships.map(item => item.id)) + 1
            : 1,
        title,
        company,
        location,
        duration,
        type
    };

    // Add internship to the array
    internships.push(newInternship);

    // Send response
    res.status(201).json({
        success: true,
        message: "Internship added successfully.",
        data: newInternship
    });

});


// PUT API - Update an existing internship
app.put("/api/internships/:id", (req, res) => {

    const id = Number(req.params.id);

    // Find internship using ID
    const internship = internships.find(item => item.id === id);

    // Check whether internship exists
    if (!internship) {
        return res.status(404).json({
            success: false,
            message: "Internship not found."
        });
    }

    const { title, company, location, duration, type } = req.body;

    // Validate required fields
    if (!title || !company || !location || !duration || !type) {
        return res.status(400).json({
            success: false,
            message: "Please provide all internship details."
        });
    }

    // Update internship details
    internship.title = title;
    internship.company = company;
    internship.location = location;
    internship.duration = duration;
    internship.type = type;

    // Send updated response
    res.status(200).json({
        success: true,
        message: "Internship updated successfully.",
        data: internship
    });

});


// DELETE API - Delete an internship
app.delete("/api/internships/:id", (req, res) => {

    const id = Number(req.params.id);

    // Find the internship index
    const internshipIndex = internships.findIndex(
        item => item.id === id
    );

    // Check whether internship exists
    if (internshipIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Internship not found."
        });
    }

    // Remove internship from the array
    const deletedInternship = internships.splice(internshipIndex, 1);

    // Send response
    res.status(200).json({
        success: true,
        message: "Internship deleted successfully.",
        data: deletedInternship[0]
    });

});


// Start server
app.listen(PORT, () => {
  console.log(`Server started on port: ${PORT}`);
});
