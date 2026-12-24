import React from "react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

function ComplaintList({ complaints, onDelete }) {
  if (!complaints.length) {
    return <div className="empty-state"><div className="empty-icon">⌕</div><h3>No complaints found</h3><p>Try changing your filters or submit a new complaint.</p></div>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>Student</th><th>Roll Number</th><th>Category</th><th>Location</th><th>Status</th><th>Date</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {complaints.map((complaint) => (
            <tr key={complaint._id}>
              <td className="student-cell">{complaint.studentName}</td>
              <td>{complaint.rollNumber}</td>
              <td>{complaint.category}</td>
              <td>{complaint.location}</td>
              <td><StatusBadge status={complaint.status} /></td>
              <td>{new Date(complaint.createdAt).toLocaleDateString()}</td>
              <td>
                <div className="table-actions">
                  <Link className="text-link" to={`/complaints/${complaint._id}`}>View</Link>
                  <button className="delete-link" onClick={() => onDelete(complaint._id)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ComplaintList;
