import { useState } from "react";
import { Link, useParams, useNavigate, useLocation } from "react-router-dom";
import {
  get,
  update,
  remove,
  useLoad,
  statuses,
} from "../services/complaint.service";
import StatusBadge from "../components/StatusBadge";
export default function ComplaintDetails() {
  const { id } = useParams();
  const { data, error } = useLoad(get, id);
  return (
    <div className="narrow">
      <Link to="/complaints">← All complaints</Link>
      <h1>Complaint details</h1>
      {error ? (
        <p role="alert">{error}</p>
      ) : data ? (
        <Record key={id} initial={data} />
      ) : (
        <p>Loading…</p>
      )}
    </div>
  );
}
function Record({ initial }) {
  const [item, setItem] = useState(initial);
  const [status, setStatus] = useState(item.status);
  const [busy, setBusy] = useState(false);
  const location = useLocation();
  const [notice, setNotice] = useState(
    location.state?.submitted ? "Complaint submitted." : "",
  );
  const [error, setError] = useState("");
  const navigate = useNavigate();
  async function save(deleting) {
    if (deleting && !window.confirm("Permanently delete this complaint?"))
      return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      if (deleting) {
        await remove(item._id);
        navigate("/complaints", { replace: true });
        return;
      }
      setItem(await update(item._id, { status }));
      setNotice("Status updated.");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section>
      <div className="row">
        <h2>{item.category}</h2>
        <StatusBadge status={item.status} />
      </div>
      <dl>
        {Object.entries({
          "Student name": item.studentName,
          "Roll number": item.rollNumber,
          Email: item.email,
          Location: item.location,
          Submitted: new Date(item.createdAt).toLocaleString("en-IN"),
          Updated: new Date(item.updatedAt).toLocaleString("en-IN"),
          "Complaint ID": item._id,
          Description: item.description,
        }).map(([label, value]) => (
          <div className={label === "Description" ? "wide" : ""} key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {notice && <p role="status">{notice}</p>}
      {error && <p role="alert">{error}</p>}
      <div className="filters manage">
        <label>
          Status
          <select
            disabled={busy}
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setNotice("");
            }}
          >
            {statuses.map((s) => (
              <option key={s} disabled={s === "Pending"}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <button
          disabled={busy || status === item.status}
          onClick={() => save(false)}
        >
          Update status
        </button>
        <button className="danger" disabled={busy} onClick={() => save(true)}>
          Delete complaint
        </button>
      </div>
    </section>
  );
}
