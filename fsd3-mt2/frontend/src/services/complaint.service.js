const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

export const getComplaints = () => request("/api/complaints");
export const getComplaint = (id) => request(`/api/complaints/${id}`);
export const createComplaint = (body) => request("/api/complaints", {
  method: "POST",
  body: JSON.stringify(body)
});
export const updateComplaint = (id, body) => request(`/api/complaints/${id}`, {
  method: "PUT",
  body: JSON.stringify(body)
});
export const deleteComplaint = (id) => request(`/api/complaints/${id}`, {
  method: "DELETE"
});
