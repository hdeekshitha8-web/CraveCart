const express  = require("express");
const mongoose = require("mongoose");
const { Course, insertCourse } = require("./course");
const app = express();
app.use(express.json());
mongoose
.connect("mongodb://127.0.01.27017/OnlineCourseDB")
.then(async () => {
    console.log("MongoDB Connected");
    await insertCourse();
})
.catch((err) => console.log(err));
 app.post("/students")
