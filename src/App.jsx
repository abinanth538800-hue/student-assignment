import React, { useState } from 'react';
import './App.css';
import AssignmentForm from './components/AssignmentForm';
import AssignmentList from './components/AssignmentList';

function App() {
  const [assignments, setAssignments] = useState([
    {
      id: 1,
      title: 'Math Homework',
      subject: 'Mathematics',
      dueDate: '2024-12-20',
      completed: false,
    },
    {
      id: 2,
      title: 'Science Project',
      subject: 'Science',
      dueDate: '2024-12-25',
      completed: false,
    },
  ]);

  const addAssignment = (newAssignment) => {
    setAssignments([...assignments, { ...newAssignment, id: Date.now() }]);
  };

  const deleteAssignment = (id) => {
    setAssignments(assignments.filter((assignment) => assignment.id !== id));
  };

  const toggleComplete = (id) => {
    setAssignments(
      assignments.map((assignment) =>
        assignment.id === id
          ? { ...assignment, completed: !assignment.completed }
          : assignment
      )
    );
  };

  return (
    <div className="App">
      <div className="container">
        <h1>📚 Assignment Tracker</h1>
        <AssignmentForm onAddAssignment={addAssignment} />
        <AssignmentList
          assignments={assignments}
          onDelete={deleteAssignment}
          onToggleComplete={toggleComplete}
        />
      </div>
    </div>
  );
}

export default App;
