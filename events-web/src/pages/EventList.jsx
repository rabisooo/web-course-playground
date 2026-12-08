import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getEvents } from "../services/api.js";

export default function EventList() {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    getEvents()
      .then(data => { setEvents(data); setStatus("ok"); })
      .catch(() => setStatus("error"));
  }, []);

  if (status === "loading") return <p>Loading...</p>;
  if (status === "error") return <p>Something went wrong.</p>;
  if (events.length === 0) return <p>No events yet.</p>;

  return (
    <ul>
      {events.map(e => (
        <li key={e.id}>
          <Link to={"/events/" + e.id}>{e.title}</Link>
        </li>
      ))}
    </ul>
  );
}