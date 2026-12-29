const express = require("express");
const mongoose = require("mongoose");

const { Course, insertCourse } = require("./course");

const app = express();

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/OnlineCourseDB")
  .then(async () => {
    console.log("MongoDB Connected");
    await insertCourse();
  })
  .catch((err) => console.log(err));

// Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});

