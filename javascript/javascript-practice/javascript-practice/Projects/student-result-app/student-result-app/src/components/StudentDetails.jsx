import React from "react";

function StudentDetails({ student, onBack }) {
  return (
    <section className="panel details-panel">
      <h2>Student Result Details</h2>
      <p className="muted">Complete result information for this student.</p>
      <div className="details-grid">
        <div><span>Student ID</span><strong>{student.id}</strong></div>
        <div><span>Name</span><strong>{student.name}</strong></div>
        <div><span>Section</span><strong>{student.section}</strong></div>
        <div><span>Marks</span><strong>{student.marks} / 100</strong></div>
        <div><span>Grade</span><strong className="grade">{student.grade}</strong></div>
      </div>
      <button className="button secondary" onClick={onBack}>Back to Students</button>
    </section>
  );
}

export default StudentDetails;