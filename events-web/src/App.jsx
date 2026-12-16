import { Routes, Route, Link } from "react-router";
import { AuthProvider, useAuth } from "./auth";
import EventList from "./pages/EventList.jsx";
import EventDetail from "./pages/EventDetail.jsx";
import NewEvent from "./pages/NewEvent.jsx";
import EventEdit from "./pages/EventEdit.jsx";
import LoginPage from "./pages/LoginPage.jsx";

function AppContent() {
  const { user, logout } = useAuth();

  return (
    <div>
      <nav>
        <Link to="/">Events</Link> {" | "}
        <Link to="/events/new">New event</Link> {" | "}
        {user ? (
          <>
            <span>{user.name}</span>{" "}
            <button type="button" onClick={logout}>
              Log out
            </button>
          </>
        ) : (
          <Link to="/login">Log in</Link>
        )}
      </nav>
      <Routes>
        <Route path="/" element={<EventList />} />
        <Route path="/events/new" element={<NewEvent />} />
        <Route path="/events/:id" element={<EventDetail />} />
        <Route path="/events/:id/edit" element={<EventEdit />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
