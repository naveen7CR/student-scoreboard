import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [students, setStudents] = useState([
    { id: 1, name: 'Alice Johnson', score: 85 },
    { id: 2, name: 'Bob Smith', score: 42 },
    { id: 3, name: 'Charlie Brown', score: 38 },
    { id: 4, name: 'Diana Prince', score: 95 },
    { id: 5, name: 'Ethan Hunt', score: 55 },
  ]);

  const [newName, setNewName] = useState('');
  const [newScore, setNewScore] = useState('');
  const [error, setError] = useState('');

  const updateScore = (id, newScore) => {
    if (newScore >= 0 && newScore <= 100) {
      setStudents(students.map(student =>
        student.id === id ? { ...student, score: newScore } : student
      ));
    }
  };

  const addStudent = (e) => {
    e.preventDefault();

    if (!newName.trim()) {
      setError('Please enter a name');
      return;
    }

    if (newScore === '' || isNaN(newScore) || newScore < 0 || newScore > 100) {
      setError('Please enter a valid score (0-100)');
      return;
    }

    const newId = Math.max(...students.map(s => s.id), 0) + 1;
    setStudents([...students, { id: newId, name: newName.trim(), score: parseInt(newScore) }]);
    setNewName('');
    setNewScore('');
    setError('');
  };

  const totalStudents = students.length;
  const avgScore = Math.round(students.reduce((sum, s) => sum + s.score, 0) / totalStudents);
  const passRate = Math.round((students.filter(s => s.score >= 40).length / totalStudents) * 100);

  return (
    <div className="app">
      <div className="header">
        <h1>🎓 Student Scoreboard</h1>
        <p>Track and manage student performance</p>
      </div>

      <div className="form-container">
        <h2>Add New Student</h2>
        <form onSubmit={addStudent}>
          <input
            type="text"
            placeholder="Student Name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Score (0-100)"
            value={newScore}
            onChange={(e) => setNewScore(e.target.value)}
            min="0"
            max="100"
          />
          <button type="submit">Add Student ➕</button>
        </form>
        {error && <div className="error">{error}</div>}
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Score</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>
                  <input
                    type="number"
                    value={student.score}
                    onChange={(e) => updateScore(student.id, parseInt(e.target.value))}
                    min="0"
                    max="100"
                  />
                </td>
                <td className={student.score >= 40 ? 'pass' : 'fail'}>
                  {student.score >= 40 ? '✅ Pass' : '❌ Fail'} ({student.score}%)
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="stats">
        <div className="stat-card">
          <h3>Total Students</h3>
          <p>{totalStudents}</p>
        </div>
        <div className="stat-card">
          <h3>Average Score</h3>
          <p>{avgScore}%</p>
        </div>
        <div className="stat-card">
          <h3>Passing Rate</h3>
          <p>{passRate}%</p>
        </div>
      </div>
    </div>
  );
};

export default App;