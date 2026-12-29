import React, { useState } from "react";

function FormValidations() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (name.trim() === "") {
      setError("Name is required");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setError("Enter a valid email");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain 6 characters");
      return;
    }

    setSuccess("Registration Successful!");

    console.log("Name:", name);
    console.log("Email:", email);

    setName("");
    setEmail("");
    setPassword("");
  }

  return (
    <div>
      <h1>Student Registration Form</h1>

      <form onSubmit={handleSubmit}>
        <label>Name:</label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br />
        <br />

        <label>Email:</label>

        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br />
        <br />

        <label>Password:</label>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">Register</button>
      </form>

      <h3 style={{ color: "red" }}>{error}</h3>

      <h3 style={{ color: "green" }}>{success}</h3>
    </div>
  );
}

export default FormValidations;