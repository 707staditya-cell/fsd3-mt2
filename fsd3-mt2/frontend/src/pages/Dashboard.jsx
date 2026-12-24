import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboardStats } from "../services/dashboard.service";
import { getComplaints } from "../services/complaint.service";
import StatusBadge from "../components/StatusBadge";

function Dashboard() {
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, resolved: 0 });
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getDashboardStats(), getComplaints()])
      .then(([dashboard, complaints]) => {
        setStats(dashboard);
        setRecent(complaints.slice(0, 5));
      })
      .catch((err) => setError(err.message));
  }, []);

  const cards = [
    { label: "Total Complaints", value: stats.total, icon: "▤", tone: "blue" },
    { label: "Pending", value: stats.pending, icon: "◷", tone: "amber" },
    { label: "In Progress", value: stats.inProgress, icon: "↻", tone: "violet" },
    { label: "Resolved", value: stats.resolved, icon: "✓", tone: "green" }
  ];

  return (
    <div className="page">
      <section className="hero">
        <div><p className="eyebrow">CAMPUS FACILITY SUPPORT</p><h1>Complaint Dashboard</h1><p>Track campus issues and keep facilities running smoothly.</p></div>
        <Link to="/submit" className="btn btn-light">＋ Submit a Complaint</Link>
      </section>
      {error && <div className="alert error">{error}. Make sure the backend and MongoDB are running.</div>}
      <section className="stats-grid">
        {cards.map((card) => <article className="stat-card" key={card.label}>
          <div className={`stat-icon ${card.tone}`}>{card.icon}</div>
          <div><p>{card.label}</p><strong>{card.value}</strong></div>
        </article>)}
      </section>
      <section className="section-heading"><div><p className="eyebrow">LATEST ACTIVITY</p><h2>Recent Complaints</h2></div><Link to="/complaints" className="text-link">View all →</Link></section>
      <div className="recent-list">
        {recent.length ? recent.map((item) => <Link to={`/complaints/${item._id}`} className="recent-item" key={item._id}>
          <div className="recent-symbol">▧</div><div className="recent-main"><strong>{item.category} issue</strong><span>{item.location} · {item.studentName}</span></div>
          <StatusBadge status={item.status} /><span className="recent-date">{new Date(item.createdAt).toLocaleDateString()}</span>
        </Link>) : <div className="empty-state"><h3>No complaints yet</h3><p>Submitted complaints will appear here.</p></div>}
      </div>
    </div>
  );
}

export default Dashboard;
