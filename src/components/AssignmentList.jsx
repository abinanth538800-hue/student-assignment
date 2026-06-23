import React from 'react';
import AssignmentItem from './AssignmentItem';
import './AssignmentList.css';

function AssignmentList({ assignments, onDelete, onToggleComplete }) {
  if (assignments.length === 0) {
    return (
      <div className="empty-state">
        <p>No assignments yet. Add one to get started! ✨</p>
      </div>
    );
  }

  const completedCount = assignments.filter((a) => a.completed).length;

  return (
    <div className="list-container">
      <div className="list-header">
        <h2>Your Assignments</h2>
        <p className="progress">
          {completedCount} of {assignments.length} completed
        </p>
      </div>
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${(completedCount / assignments.length) * 100}%`,
          }}
        ></div>
      </div>
      <ul className="assignment-list">
        {assignments.map((assignment) => (
          <AssignmentItem
            key={assignment.id}
            assignment={assignment}
            onDelete={onDelete}
            onToggleComplete={onToggleComplete}
          />
        ))}
      </ul>
    </div>
  );
}

export default AssignmentList;
