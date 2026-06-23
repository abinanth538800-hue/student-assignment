import React from 'react';
import './AssignmentItem.css';

function AssignmentItem({ assignment, onDelete, onToggleComplete }) {
  const isOverdue =
    new Date(assignment.dueDate) < new Date() && !assignment.completed;

  return (
    <li className={`assignment-item ${assignment.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}>
      <div className="assignment-content">
        <input
          type="checkbox"
          checked={assignment.completed}
          onChange={() => onToggleComplete(assignment.id)}
          className="checkbox"
        />
        <div className="assignment-details">
          <h3>{assignment.title}</h3>
          <p className="subject">{assignment.subject}</p>
          <p className="due-date">
            📅 Due: {new Date(assignment.dueDate).toLocaleDateString()}
          </p>
        </div>
      </div>
      <button
        className="btn-delete"
        onClick={() => onDelete(assignment.id)}
        title="Delete assignment"
      >
        🗑️
      </button>
    </li>
  );
}

export default AssignmentItem;
