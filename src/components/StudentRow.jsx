import React from 'react';
import './StudentRow.css';

const StudentRow = ({ student, onUpdateScore }) => {
    const handleScoreChange = (e) => {
        const newScore = parseInt(e.target.value);
        if (!isNaN(newScore) && newScore >= 0 && newScore <= 100) {
            onUpdateScore(student.id, newScore);
        }
    };

    const status = student.score >= 40 ? 'Pass' : 'Fail';
    const statusClass = student.score >= 40 ? 'pass' : 'fail';

    return (
        <tr className="student-row">
            <td className="student-name">{student.name}</td>
            <td className="student-score-cell">
                <input
                    type="number"
                    className="score-input"
                    value={student.score}
                    onChange={handleScoreChange}
                    min="0"
                    max="100"
                    step="1"
                />
            </td>
            <td className={`status ${statusClass}`}>
                {status} {status === 'Pass' ? '✅' : '❌'}
            </td>
            <td className="score-value">{student.score}%</td>
        </tr>
    );
};

export default StudentRow;