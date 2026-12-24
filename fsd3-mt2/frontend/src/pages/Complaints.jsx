import React, { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import ComplaintList from "../components/ComplaintList";
import { deleteComplaint, getComplaints } from "../services/complaint.service";

const categories = ["Classroom", "Laboratory", "Library", "Washroom", "Electricity", "Internet", "Other"];

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const location = useLocation();

  const loadComplaints = async () => {
    try {
      setComplaints(await getComplaints());
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => { loadComplaints(); }, []);

  const filtered = useMemo(() => complaints.filter((item) => {
    const matchesRoll = item.rollNumber.toLowerCase().includes(search.toLowerCase().trim());
    return matchesRoll && (!category || item.category === category) && (!status || item.status === status);
  }), [complaints, search, category, status]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this complaint?")) return;
    try {
      await deleteComplaint(id);
      setComplaints((current) => current.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return <div className="page">
    <div className="page-heading row-heading"><div><p className="eyebrow">CAMPUS ISSUE RECORDS</p><h1>All Complaints</h1><p>Search, filter and manage submitted facility complaints.</p></div><span className="count-pill">{filtered.length} records</span></div>
    {location.state?.success && <div className="alert success">{location.state.success}</div>}
    {error && <div className="alert error">{error} — check the backend connection.</div>}
    <section className="filter-panel">
      <label className="search-box"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by roll number..." /></label>
      <label><span className="filter-label">Category</span><select value={category} onChange={(e) => setCategory(e.target.value)}><option value="">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
      <label><span className="filter-label">Status</span><select value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option><option>Pending</option><option>In Progress</option><option>Resolved</option></select></label>
      <button className="btn btn-outline" onClick={() => { setSearch(""); setCategory(""); setStatus(""); }}>Reset</button>
    </section>
    <ComplaintList complaints={filtered} onDelete={handleDelete} />
  </div>;
}

export default Complaints;
