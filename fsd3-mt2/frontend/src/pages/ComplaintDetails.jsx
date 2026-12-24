import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import { getComplaint, updateComplaint } from "../services/complaint.service";

function ComplaintDetails() {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getComplaint(id).then(setComplaint).catch((err) => setError(err.message));
  }, [id]);

  const changeStatus = async (event) => {
    setSaving(true);
    setError("");
    try {
      const result = await updateComplaint(id, { status: event.target.value });
      setComplaint(result.complaint);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (error && !complaint) return <div className="page"><div className="alert error">{error}</div><Link to="/complaints" className="text-link">← Back to complaints</Link></div>;
  if (!complaint) return <div className="page loading">Loading complaint details...</div>;

  return <div className="page narrow-page">
    <Link to="/complaints" className="back-link">← Back to all complaints</Link>
    <div className="details-header"><div><p className="eyebrow">COMPLAINT DETAILS</p><h1>{complaint.category} Issue</h1><p>Submitted on {new Date(complaint.createdAt).toLocaleString()}</p></div><StatusBadge status={complaint.status} /></div>
    {error && <div className="alert error">{error}</div>}
    <section className="details-card">
      <h2>Student Information</h2>
      <div className="details-grid">
        <div><span>Student Name</span><strong>{complaint.studentName}</strong></div>
        <div><span>Roll Number</span><strong>{complaint.rollNumber}</strong></div>
        <div><span>Email Address</span><strong>{complaint.email}</strong></div>
        <div><span>Category</span><strong>{complaint.category}</strong></div>
        <div><span>Location</span><strong>{complaint.location}</strong></div>
        <div><span>Last Updated</span><strong>{new Date(complaint.updatedAt).toLocaleString()}</strong></div>
      </div>
      <div className="description-block"><span>Complaint Description</span><p>{complaint.description}</p></div>
      <div className="status-control"><label htmlFor="status">Update Complaint Status</label><select id="status" value={complaint.status} onChange={changeStatus} disabled={saving}><option>Pending</option><option>In Progress</option><option>Resolved</option></select>{saving && <small>Saving status...</small>}</div>
    </section>
  </div>;
}

export default ComplaintDetails;
