import React, { useState } from "react";

const initialForm = {
  studentName: "",
  rollNumber: "",
  email: "",
  category: "Classroom",
  location: "",
  description: ""
};

const categories = ["Classroom", "Laboratory", "Library", "Washroom", "Electricity", "Internet", "Other"];

function ComplaintForm({ onSubmit, submitting = false }) {
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const success = await onSubmit(form);
    if (success) setForm(initialForm);
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>Student Name
          <input name="studentName" value={form.studentName} onChange={handleChange} required minLength="2" maxLength="80" placeholder="Enter your full name" />
        </label>
        <label>Roll Number
          <input name="rollNumber" value={form.rollNumber} onChange={handleChange} required placeholder="Enter roll number" />
        </label>
        <label>Email
          <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="name@example.com" />
        </label>
        <label>Category
          <select name="category" value={form.category} onChange={handleChange} required>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
        </label>
        <label className="full-width">Location
          <input name="location" value={form.location} onChange={handleChange} required placeholder="e.g. Block A, Room 204" />
        </label>
        <label className="full-width">Complaint Description
          <textarea name="description" value={form.description} onChange={handleChange} required minLength="5" maxLength="1000" rows="5" placeholder="Describe the issue clearly..." />
        </label>
      </div>
      <p className="form-note">New complaints are automatically marked as Pending.</p>
      <button className="btn btn-primary" disabled={submitting}>{submitting ? "Submitting..." : "Submit Complaint"}</button>
    </form>
  );
}

export default ComplaintForm;
