import React, { useState } from "react";

function StudentForm({ student, onSubmit, onCancel }) {
  const [name, setName] = useState(student ? student.name : "");
  const [section, setSection] = useState(student ? student.section : "");
  const [marks, setMarks] = useState(student ? String(student.marks) : "");
  const [grade, setGrade] = useState(student ? student.grade : "");

  function handleSubmit(event) {
    event.preventDefault();
    const numericMarks = Number(marks);
    if (!name.trim() || !section.trim() || !grade || marks === "" ||
        !Number.isFinite(numericMarks) || numericMarks < 0 || numericMarks > 100) {
      alert("Please enter valid details. Marks must be between 0 and 100.");
      return;
    }
    onSubmit({
      name: name.trim(),
      section: section.trim().toUpperCase(),
      marks: numericMarks,
      grade
    });
  }

  return (
    <section className="panel form-panel">
      <h2>{student ? "Edit Student" : "Add New Student"}</h2>
      <p className="muted">Enter the student's result details below.</p>
      <form onSubmit={handleSubmit}>
        <label>Student Name
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter full name" required />
        </label>
        <label>Section
          <input value={section} onChange={(e) => setSection(e.target.value)} placeholder="e.g. A" required maxLength="10" />
        </label>
        <label>Marks (0–100)
          <input type="number" min="0" max="100" value={marks} onChange={(e) => setMarks(e.target.value)} placeholder="Enter marks" required />
        </label>
        <label>Grade
          <select value={grade} onChange={(e) => setGrade(e.target.value)} required>
            <option value="">Select grade</option>
            <option value="A+">A+</option><option value="A">A</option>
            <option value="B">B</option><option value="C">C</option>
            <option value="D">D</option><option value="F">F</option>
          </select>
        </label>
        <div className="form-actions">
          <button className="button primary" type="submit">{student ? "Save Changes" : "Add Student"}</button>
          <button className="button secondary" type="button" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;