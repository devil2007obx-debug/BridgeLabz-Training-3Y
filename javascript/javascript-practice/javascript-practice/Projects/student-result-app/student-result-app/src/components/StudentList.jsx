import React from "react";

function StudentList({ students, onLoad, onAdd, onEdit, onDelete, onView, search, setSearch }) {
  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.section} ${student.grade}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <h2>Student Records</h2>
          <p className="muted">Load and manage student result information.</p>
        </div>
        <div className="toolbar">
          <button className="button secondary" onClick={onLoad}>Load Students</button>
          <button className="button primary" onClick={onAdd}>+ Add Student</button>
        </div>
      </div>

      <input
        className="search-input"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search by name, section or grade..."
        aria-label="Search students"
      />

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>#</th><th>Name</th><th>Section</th><th>Marks</th><th>Grade</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filteredStudents.length === 0 ? (
              <tr><td colSpan="6" className="empty">No students found. Click “Load Students” to refresh records.</td></tr>
            ) : filteredStudents.map((student, index) => (
              <tr key={student.id}>
                <td>{index + 1}</td>
                <td className="student-name">{student.name}</td>
                <td>{student.section}</td>
                <td>{student.marks}/100</td>
                <td><span className="grade">{student.grade}</span></td>
                <td>
                  <div className="actions">
                    <button className="button small info" onClick={() => onView(student)}>View</button>
                    <button className="button small secondary" onClick={() => onEdit(student)}>Edit</button>
                    <button className="button small danger" onClick={() => onDelete(student.id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted record-count">Showing {filteredStudents.length} of {students.length} student(s)</p>
    </section>
  );
}

export default StudentList;