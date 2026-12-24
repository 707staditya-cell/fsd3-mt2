import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { categories, create } from "../services/complaint.service";
export default function ComplaintForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  async function submit(e) {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget));
    if (Object.values(values).some((v) => !v.trim()))
      return setError("Please complete every field.");
    setBusy(true);
    try {
      const item = await create(values);
      navigate("/complaints/" + item._id, {
        replace: true,
        state: { submitted: true },
      });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }
  return (
    <form onSubmit={submit}>
      <label>
        Student name
        <input
          name="studentName"
          autoComplete="name"
          required
          maxLength={100}
        />
      </label>
      <label>
        Roll number
        <input
          name="rollNumber"
          required
          maxLength={40}
          pattern="[a-zA-Z0-9][a-zA-Z0-9_\/\-]*"
          title="Start with a letter or number. Use letters, digits, underscores, slashes or hyphens."
        />
      </label>
      <label className="wide">
        Email address
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          maxLength={254}
        />
      </label>
      <label>
        Category
        <select name="category" required defaultValue="">
          <option value="" disabled>
            Select a facility
          </option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label>
        Location
        <input
          name="location"
          required
          placeholder="e.g. Block B, room 204"
          maxLength={150}
        />
      </label>
      <label className="wide">
        Description
        <textarea
          name="description"
          rows="5"
          placeholder="Describe the issue and when you noticed it."
          required
          maxLength={2000}
        />
      </label>
      {error && (
        <div className="wide" role="alert">
          {error}
        </div>
      )}
      <div className="wide actions">
        <Link to="/">Cancel</Link>
        <button disabled={busy}>
          {busy ? "Submitting…" : "Submit complaint"}
        </button>
      </div>
    </form>
  );
}
