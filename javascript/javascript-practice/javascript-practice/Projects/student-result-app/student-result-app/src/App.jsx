import React, { useState, useEffect } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import { getStudents, addStudent, updateStudent, deleteStudent } from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [mode, setMode] = useState("list");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadStudents() {
    try {
      const data = await getStudents();
      setStudents(data);
      setError("");
      setMessage(`${data.length} student record(s) loaded.`);
    } catch (err) {
      setError(err.message);
      setMessage("");
    }
  }

  // Load records automatically when the page opens
  useEffect(() => {
    loadStudents();
  }, []);

  async function handleAdd(student) {
    try {
      await addStudent(student);
      setMode("list");
      await loadStudents();
      setMessage("Student added successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleUpdate(student) {
    try {
      await updateStudent(selectedStudent.id, student);
      setSelectedStudent(null);
      setMode("list");
      await loadStudents();
      setMessage("Student updated successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      await deleteStudent(id);
      await loadStudents();
      setMessage("Student deleted successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  function openEdit(student) {
    setSelectedStudent(student);
    setMode("edit");
  }

  function openDetails(student) {
    setSelectedStudent(student);
    setMode("details");
  }

  return (
    <main className="app-shell">
      <header className="hero">
        <div className="hero-inner">
          <div className="brand-mark">SR</div>
          <div>
            <p className="eyebrow">STUDENT ACADEMIC PORTAL</p>
            <h1>Student Result Management System</h1>
            <p className="hero-subtitle">Manage student records and academic performance in one place.</p>
          </div>
        </div>
      </header>

      <div className="content">
        <div className="welcome-row">
          <div><h2>Dashboard</h2><p className="muted">Student information and result records</p></div>
          <div className="stat-card"><span>Total loaded records</span><strong>{students.length}</strong></div>
        </div>

        {error && <div className="notice error" role="alert">{error}</div>}
        {message && !error && <div className="notice" role="status">{message}</div>}

        {mode === "list" && (
          <StudentList
            students={students}
            onLoad={loadStudents}
            onAdd={() => { setSelectedStudent(null); setMode("add"); }}
            onEdit={openEdit}
            onDelete={handleDelete}
            onView={openDetails}
            search={search}
            setSearch={setSearch}
          />
        )}
        {mode === "add" && <StudentForm onSubmit={handleAdd} onCancel={() => setMode("list")} />}
        {mode === "edit" && selectedStudent && (
          <StudentForm student={selectedStudent} onSubmit={handleUpdate} onCancel={() => setMode("list")} />
        )}
        {mode === "details" && selectedStudent && (
          <StudentDetails student={selectedStudent} onBack={() => setMode("list")} />
        )}

        <footer>Student Result Management System <span>•</span> React + JSON Server</footer>
      </div>
    </main>
  );
}

export default App;