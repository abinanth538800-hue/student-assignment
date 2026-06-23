import React, { useState } from 'react';
import './AssignmentForm.css';

function AssignmentForm({ onAddAssignment }) {
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    dueDate: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title && formData.subject && formData.dueDate) {
      onAddAssignment({
        ...formData,
        completed: false,
      });
      setFormData({ title: '', subject: '', dueDate: '' });
    } else {
      alert('Please fill in all fields');
    }
  };

  return (
    <div className="form-container">
      <h2>Add New Assignment</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Assignment Title:</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter assignment title"
          />
        </div>
        <div className="form-group">
          <label htmlFor="subject">Subject:</label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Enter subject"
          />
        </div>
        <div className="form-group">
          <label htmlFor="dueDate">Due Date:</label>
          <input
            type="date"
            id="dueDate"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
          />
        </div>
        <button type="submit" className="btn-submit">
          Add Assignment
        </button>
      </form>
    </div>
  );
}

export default AssignmentForm;
