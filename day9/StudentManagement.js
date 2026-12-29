const fs = require("fs");
const path = require("path");

const generateStudentId = require("./idGenerator");

const filePath = path.join(__dirname, "data", "students.json");

// Read student records
function getStudents() {
  const data = fs.readFileSync(filePath, "utf8");
  return JSON.parse(data);
}

// Register a new student
function registerStudent(name, course, email) {
  const students = getStudents();

  const newStudent = {
    id: generateStudentId(),
    name: name,
    course: course,
    email: email,
  };

  students.push(newStudent);

  fs.writeFileSync(filePath, JSON.stringify(students, null, 4));

  return newStudent;
}

// Display all students
function getAllStudents() {
  return getStudents();
}

// Search student by ID
function searchStudent(id) {
  const students = getStudents();

  return students.find(function (student) {
    return student.id === id;
  });
}

// Delete student
function deleteStudent(id) {
  let students = getStudents();

  const initialLength = students.length;

  students = students.filter(function (student) {
    return student.id !== id;
  });

  if (students.length === initialLength) {
    return false;
  }

  fs.writeFileSync(filePath, JSON.stringify(students, null, 4));

  return true;
}

module.exports = {
  registerStudent,
  getAllStudents,
  searchStudent,
  deleteStudent,
};