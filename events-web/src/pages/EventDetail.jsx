import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { getEvent, deleteEvent } from "../services/api.js";

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getEvent(id).then(setEvent).catch(e => setError(e.message));
  }, [id]);

  async function handleDelete() {
    await deleteEvent(id);
    navigate("/");
  }

  if (error) return <p>{error}</p>;
  if (!event) return <p>Loading...</p>;

  return (
    <div>
      <h2>{event.title}</h2>
      <p>{event.date.slice(0, 10)}</p>
      <Link to={"/events/" + id + "/edit"}>Edit</Link>{" "}
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}
