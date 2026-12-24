import { useEffect, useState } from "react";
export const categories = [
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other",
];
export const statuses = ["Pending", "In Progress", "Resolved"];
export async function request(path, method = "GET", body) {
  const response = await fetch(
    (import.meta.env.VITE_API_BASE || "/api") + path,
    {
      method,
      headers: body ? { "Content-Type": "application/json" } : {},
      body: JSON.stringify(body),
    },
  );
  if (!response.headers.get("content-type")?.includes("application/json"))
    throw Error("Check the API server and MongoDB connection.");
  const data = await response.json();
  if (!response.ok) throw Error(data.message || "Request failed.");
  return data;
}
export const list = (query) => request("/complaints?" + query);
export const get = (id) => request("/complaints/" + id);
export const create = (body) => request("/complaints", "POST", body);
export const update = (id, body) => request("/complaints/" + id, "PUT", body);
export const remove = (id) => request("/complaints/" + id, "DELETE");

// Ignore late responses when filters or the selected page change.
export function useLoad(loader, key = "") {
  const [state, set] = useState({});
  useEffect(() => {
    let active = true;
    set({});
    loader(key)
      .then((data) => {
        if (active) set({ data });
      })
      .catch((e) => {
        if (active) set({ error: e.message });
      });
    return () => {
      active = false;
    };
  }, [loader, key]);
  return state;
}
