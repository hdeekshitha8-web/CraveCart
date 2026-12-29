const mongoose = require("mongoose");
const courseSchema = new mongoose
.Schema({
    title: String,
    instructor : String,
    Duration : Number,
    Price : Number,
});
const Course = mongoose.model("Course", courseSchema);
async function insertCourse() {
    const course = new Course({
        title : "aiml",
        instructor : "alice",
        duration : 1,
        price : 850,

    });
    await course.save();
    console.log("Student Inserted Successfully");

}
module.exports = {Course, insertCourse };
