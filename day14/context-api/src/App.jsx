import { useState, useEffect } from "react";

function App() {
  const [students, setStudents] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then((response) => {
          if (!response.ok) {
            throw new Error("Failed to fetch data");
          }

          return response.json();
        })

        .then((data) => {
          setStudents(data);

          setLoading(false);
        })

        .catch((error) => {
          setError(error.message);

          setLoading(false);
        });
    }, 2000);
  }, []);

  if (loading) {
    return <h2>Loading student details...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div>
      <h1>Student Management System</h1>

      {students.map((student) => (
        <div key={student.id}>
          <h3>{student.name}</h3>

          <p>{student.email}</p>
        </div>
      ))}
    </div>
  );
}

export default App;