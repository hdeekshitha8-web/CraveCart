const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());


mongoose.connect("mongodb://127.0.0.1:27017/onlineCourseDB")
.then(async () => {
    console.log("MongoDB Connected");

    await insertCourse();
})
.catch((err) => console.log(err));

const courseSchema = new mongoose.Schema({
    courseName: String,
    courseDuration: String,
    courseFee: Number
});


const Course = mongoose.model("Course", courseSchema);


async function insertCourse() {
    try {
        const course = new Course({
            courseName: "Full Stack Development",
            courseDuration: "6 Months",
            courseFee: 15000
        });

        await course.save();
        console.log("Course Inserted Successfully");
    }
    catch (err) {
        console.log(err);
    }
}


app.get('/courses', async (req, res) => {
    try {
        const courses = await Course.find();
        res.send(courses);
    }
    catch (err) {
        res.send(err);
    }
});

app.post('/courses', async (req, res) => {
    try {
        const course = new Course(req.body);
        await course.save();
        res.send("Course Added Successfully");
    }
    catch (err) {
        res.send(err);
    }
});


app.delete('/courses/:id', async (req, res) => {
    try {
        await Course.findByIdAndDelete(req.params.id);
        res.send("Course Deleted Successfully");
    }
    catch (err) {
        res.send(err);
    }
});


app.listen(5000, () => {
    console.log("Server running on port 5000");
});
