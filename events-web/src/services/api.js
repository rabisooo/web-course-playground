const BASE = import.meta.env.VITE_API_URL;

async function request(path, options = {}) {
  const token = localStorage.getItem("token");
  const res = await fetch(BASE + path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
      ...(options.headers || {}),
    },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || "HTTP " + res.status);
  }
  return res.status === 204 ? null : res.json();
}

export const getEvents = () => request("/events");
export const getEvent = (id) => request("/events/" + id);
export const createEvent = (data) =>
  request("/events", { method: "POST", body: JSON.stringify(data) });
export const updateEvent = (id, data) =>
  request("/events/" + id, { method: "PUT", body: JSON.stringify(data) });
export const deleteEvent = (id) =>
  request("/events/" + id, { method: "DELETE" });

export const login = (email, password) =>
  request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
