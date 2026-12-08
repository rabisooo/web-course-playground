import { Routes, Route, Link } from "react-router";
import EventList from "./pages/EventList.jsx";
import EventDetail from "./pages/EventDetail.jsx";
import NewEvent from "./pages/NewEvent.jsx";

export default function App() {
  return (
    <div>
      <nav>
        <Link to="/">Events</Link> {" | "}
        <Link to="/events/new">New event</Link>
      </nav>
      <Routes>
        <Route path="/" element={<EventList />} />
        <Route path="/events/new" element={<NewEvent />} />
        <Route path="/events/:id" element={<EventDetail />} />
      </Routes>
    </div>
  );
}