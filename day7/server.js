const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

// Database Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/studentDB3")
  .then(() => console.log("MongoDB Connected"))
  .catch((error) => console.log(error));

// Student Schema with Validation
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
  },

  age: {
    type: Number,
    required: true,
    min: [16, "Age must be at least 16"],
    max: [60, "Age cannot exceed 60"],
  },

  email: {
    type: String,
    required: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
});

const Student = mongoose.model("Student", studentSchema);

// Create Student API
app.post("/students", async (req, res, next) => {
  try {
    const student = await Student.create(req.body);

    res.status(201).json({
      message: "Student Added Successfully",
      data: student,
    });
  } catch (error) {
    next(error);
  }
});

// Get All Students API
app.get("/students", async (req, res, next) => {
  try {
    const students = await Student.find();

    res.json(students);
  } catch (error) {
    next(error);
  }
});

// Centralized Error Handling Middleware
app.use((err, req, res, next) => {
  console.log(err);

  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation Failed",
      error: err.message,
    });
  }

  res.status(500).json({
    message: "Internal Server Error",
  });
});

// Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
