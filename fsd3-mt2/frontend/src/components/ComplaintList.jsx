import { Link } from "react-router-dom";
import { ArrowUpRight, Inbox } from "lucide-react";
import StatusBadge from "./StatusBadge";
export default function ComplaintList({ items, filtered = false }) {
  if (!items.length)
    return (
      <div className="empty">
        <Inbox />
        <h3>{filtered ? "No matches found" : "No complaints yet"}</h3>
        {filtered ? (
          "Try another roll number or clear the filters."
        ) : (
          <Link to="/submit">Submit your first complaint →</Link>
        )}
      </div>
    );
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            {["Facility", "Student", "Submitted", "Status", "Details"].map(
              (title) => (
                <th key={title}>{title}</th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {items.map((c) => (
            <tr key={c._id}>
              <td>
                <Link to={"/complaints/" + c._id}>{c.category}</Link>
                <small>{c.location}</small>
              </td>
              <td>
                {c.studentName}
                <small>{c.rollNumber}</small>
              </td>
              <td>
                {new Date(c.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </td>
              <td>
                <StatusBadge status={c.status} />
              </td>
              <td>
                <Link to={"/complaints/" + c._id}>
                  View <ArrowUpRight />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
