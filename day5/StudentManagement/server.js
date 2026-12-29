const mongoose = require("mongoose");

// Creating Student Schema
const studentSchema = new mongoose.Schema({
  name: String,
  rollNo: Number,
  department: String,
  age: Number,
  email: String,
});

// Creating Student Model
const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
