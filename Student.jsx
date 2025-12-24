import React, { useEffect, useState } from 'react';

function Student() {
  gh repo create your-username/student-management-system --public --source=. --remote=origin --push  gh repo create your-username/student-management-system --public --source=. --remote=origin --push  gh repo create your-username/student-management-system --public --source=. --remote=origin --push  const [student, setStudent] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('http://localhost:5555/student/student');
        if (!response.ok) {
          console.error('Failed to fetch students', response.status);
          return;
        }
        const data = await response.json();
        setStudent(data.data || []);
      } catch (err) {
        console.error('Error fetching students:', err);
      }
    }
    fetchData();
  }, []);

  const getInitials = (name) => {
    if (!name) return 'S';
    const parts = name.trim().split(' ');
    return (parts[0]?.[0] || '') + (parts[1]?.[0] || '');
  };

  return (
    <section className="students-section" aria-labelledby="students-title">
      <div className="section-header">
        <div>
          <h2 id="students-title" className="page-title">Students</h2>
          <p className="page-subtitle">List of registered students</p>
        </div>
        <div className="controls">
          <input className="form-control" placeholder="Search students..." aria-label="Search students" />
          <button className="btn btn-primary" aria-label="Add student">+ Add Student</button>
        </div>
      </div>

      <div className="students-grid">
        {student.length === 0 && <p className="kicker">No students found.</p>}
        {student.map((items, idx) => {
          return (
            <article key={items._id || items.id || idx} className="student-card" role="article" aria-labelledby={`student-${idx}`}>
              <div className="student-avatar" aria-hidden="true">{getInitials(items.name)}</div>
              <div className="student-body">
                <h3 id={`student-${idx}`} className="student-name">{items.name || 'Untitled'}</h3>
                <p className="student-meta">
                  <span className="chip">{items.dept || '—'}</span>
                  <span className="meta-age">Age: {items.age ?? '—'}</span>
                </p>
              </div>
              <div className="student-actions">
                <button className="icon-btn" aria-label={`Edit ${items.name || 'student'}`}>✏️</button>
                <button className="icon-btn btn-danger" aria-label={`Delete ${items.name || 'student'}`}>🗑️</button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Student;
