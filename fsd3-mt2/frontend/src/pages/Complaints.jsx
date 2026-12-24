import { useSearchParams } from "react-router-dom";
import {
  list,
  useLoad,
  categories,
  statuses,
} from "../services/complaint.service";
import ComplaintList from "../components/ComplaintList";
export default function Complaints() {
  const [params, set] = useSearchParams();
  const { data, error } = useLoad(list, params.toString());
  function change(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    set(next, { replace: true });
  }
  return (
    <>
      <div className="eyebrow">Campus facilities</div>
      <h1>All complaints</h1>
      <section>
        <div className="filters">
          <label>
            Roll number
            <input
              type="search"
              placeholder="Search roll number"
              maxLength={40}
              value={params.get("rollNumber") || ""}
              onChange={(e) => change("rollNumber", e.target.value.trim())}
            />
          </label>
          {[
            ["category", "Category", categories],
            ["status", "Status", statuses],
          ].map(([key, label, options]) => (
            <label key={key}>
              {label}
              <select
                value={params.get(key) || ""}
                onChange={(e) => change(key, e.target.value)}
              >
                <option value="">
                  All {key === "category" ? "categories" : "statuses"}
                </option>
                {options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
          ))}
          <button className="light" onClick={() => set({})}>
            Clear filters
          </button>
        </div>
        {error ? (
          <p role="alert">{error}</p>
        ) : data ? (
          <ComplaintList items={data} filtered={!!params.size} />
        ) : (
          <p>Loading…</p>
        )}
      </section>
    </>
  );
}
