import React, { useState, useEffect } from "react";

function StudentManagemnt() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [students, setStudents] = useState([]);

  const [message, setMessage] = useState("");

  useEffect(() => {
    document.title = "Student Management";
  }, []);

  function addStudent(event) {
    event.preventDefault();

    if (name.trim() === "") {
      setMessage("Please enter student name");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setMessage("Please enter valid email");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name,
      email: email,
    };

    setStudents([...students, newStudent]);

    setName("");
    setEmail("");

    setMessage("Student Added Successfully");
  }

  function deleteStudent(id) {
    const updatedStudents = students.filter(function (student) {
      return student.id !== id;
    });

    setStudents(updatedStudents);
  }

  return (
    <div>
      <h1>Student Management System</h1>

      <form onSubmit={addStudent}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">Add Student</button>
      </form>

      <h3>{message}</h3>

      <h2>Student Details</h2>

      {students.length === 0 ? (
        <p>No Students Available</p>
      ) : (
        <ul>
          {students.map(function (student) {
            return (
              <li key={student.id}>
                {student.name} -{student.email}
                <button onClick={() => deleteStudent(student.id)}>
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default StudentManagemnt;