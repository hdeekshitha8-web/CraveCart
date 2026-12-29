const http = require("http");
const { URL } = require("url");

const studentManager = require("./studentManager");

const server = http.createServer(function (req, res) {
  const url = new URL(req.url, "http://localhost:3000");

  res.setHeader("Content-Type", "application/json");

  // Home page
  if (req.method === "GET" && url.pathname === "/") {
    res.end(
      JSON.stringify({
        message: "Welcome to CampusNova Student Registration System",
      }),
    );
  }

  // Register student
  else if (req.method === "POST" && url.pathname === "/register") {
    let body = "";

    req.on("data", function (chunk) {
      body += chunk;
    });

    req.on("end", function () {
      try {
        const student = JSON.parse(body);

        if (!student.name || !student.course || !student.email) {
          res.statusCode = 400;
          return res.end(
            JSON.stringify({
              message: "Please provide name, course and email",
            }),
          );
        }

        const newStudent = studentManager.registerStudent(
          student.name,
          student.course,
          student.email,
        );

        res.statusCode = 201;

        res.end(
          JSON.stringify({
            message: "Student registered successfully",
            student: newStudent,
          }),
        );
      } catch (error) {
        res.statusCode = 400;
        res.end(
          JSON.stringify({
            message: "Invalid JSON data",
          }),
        );
      }
    });
  }

  // View all students
  else if (req.method === "GET" && url.pathname === "/students") {
    const students = studentManager.getAllStudents();

    res.end(JSON.stringify(students));
  }

  // Search student
  else if (req.method === "GET" && url.pathname === "/search") {
    const id = url.searchParams.get("id");

    const student = studentManager.searchStudent(id);

    if (student) {
      res.end(JSON.stringify(student));
    } else {
      res.statusCode = 404;
      res.end(
        JSON.stringify({
          message: "Student not found",
        }),
      );
    }
  }

  // Delete student
  else if (req.method === "DELETE" && url.pathname === "/delete") {
    const id = url.searchParams.get("id");

    const deleted = studentManager.deleteStudent(id);

    if (deleted) {
      res.end(
        JSON.stringify({
          message: "Student deleted successfully",
        }),
      );
    } else {
      res.statusCode = 404;
      res.end(
        JSON.stringify({
          message: "Student not found",
        }),
      );
    }
  }

  // Invalid route
  else {
    res.statusCode = 404;

    res.end(
      JSON.stringify({
        message: "Invalid URL",
      }),
    );
  }
});

server.listen(3000, function () {
  console.log("CampusNova server running at http://localhost:3000");
});

/* CampusNova/
│
├── server.js
│
├── studentManager.js
│
├── idGenerator.js
│
└── data/
    └── students.json */