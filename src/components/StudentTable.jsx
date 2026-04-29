import React from 'react';
import StudentRow from './StudentRow';
import './StudentTable.css';

const StudentTable = ({ students, onUpdateScore }) => {
    return (
        <div className="table-container">
            <table className="student-table">
                <thead>
                    <tr>
                        <th>Student Name</th>
                        <th>Update Score</th>
                        <th>Status</th>
                        <th>Score</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => (
                        <StudentRow
                            key={student.id}
                            student={student}
                            onUpdateScore={onUpdateScore}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default StudentTable;