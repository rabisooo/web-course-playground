import { Routes, Route, Link } from "react-router";
import EventList from "./pages/EventList.jsx";
import EventDetail from "./pages/EventDetail.jsx";
import NewEvent from "./pages/NewEvent.jsx";
import EventEdit from "./pages/EventEdit.jsx";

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
        <Route path="/events/:id/edit" element={<EventEdit />} />
      </Routes>
    </div>
  );
}