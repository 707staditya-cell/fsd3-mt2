import { Link } from "react-router-dom";
import { ClipboardList, Clock3, Loader, CheckCircle2 } from "lucide-react";
import { overview } from "../services/dashboard.service";
import { useLoad } from "../services/complaint.service";
import ComplaintList from "../components/ComplaintList";
const cards = [
  ["total", "Total complaints", ClipboardList],
  ["pending", "Pending", Clock3],
  ["inProgress", "In Progress", Loader],
  ["resolved", "Resolved", CheckCircle2],
];
export default function Dashboard() {
  const { data, error } = useLoad(overview);
  return (
    <>
      <div className="eyebrow">Campus facilities</div>
      <h1>Complaint dashboard</h1>
      {error ? (
        <p role="alert">{error}</p>
      ) : !data ? (
        <p>Loading dashboard…</p>
      ) : (
        <>
          <div className="cards">
            {cards.map(([key, label, Icon]) => (
              <Link
                key={key}
                className={"card " + key}
                to={
                  key === "total"
                    ? "/complaints"
                    : "/complaints?status=" + encodeURIComponent(label)
                }
              >
                <Icon />
                {label}
                <strong>{data.stats[key]}</strong>
              </Link>
            ))}
          </div>
          <section>
            <div className="row">
              <h2>Recent complaints</h2>
              <Link to="/complaints">View all →</Link>
            </div>
            <ComplaintList items={data.recent} />
          </section>
        </>
      )}
    </>
  );
}
