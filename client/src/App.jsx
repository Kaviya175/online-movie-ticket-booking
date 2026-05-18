import { Film, LogOut, Ticket, UserCircle } from "lucide-react";
import { Link, NavLink, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Admin from "./pages/Admin.jsx";
import BookingConfirmation from "./pages/BookingConfirmation.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import MovieDetails from "./pages/MovieDetails.jsx";
import Movies from "./pages/Movies.jsx";
import MyBookings from "./pages/MyBookings.jsx";
import Register from "./pages/Register.jsx";
import SeatSelection from "./pages/SeatSelection.jsx";
import { useAuth } from "./state/AuthContext.jsx";

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

function AdminRoute({ children }) {
  const { user } = useAuth();
  return user?.role === "admin" ? children : <Navigate to="/" replace />;
}

function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <>
      <header className="topbar">
        <Link className="brand" to="/">
          <Film size={24} />
          CineBook
        </Link>
        <nav>
          <NavLink to="/movies">Movies</NavLink>
          {user && <NavLink to="/bookings">My Bookings</NavLink>}
          {user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
        </nav>
        <div className="account">
          {user ? (
            <>
              <span>
                <UserCircle size={18} />
                {user.name}
              </span>
              <button className="iconButton" onClick={handleLogout} title="Logout">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <Link className="button ghost" to="/login">
              Login
            </Link>
          )}
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:id" element={<MovieDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/shows/:id/seats"
            element={
              <ProtectedRoute>
                <SeatSelection />
              </ProtectedRoute>
            }
          />
          <Route
            path="/booking-confirmation"
            element={
              <ProtectedRoute>
                <BookingConfirmation />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bookings"
            element={
              <ProtectedRoute>
                <MyBookings />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <Admin />
              </AdminRoute>
            }
          />
        </Routes>
      </main>
      <footer>
        <Ticket size={16} />
        MERN movie ticket booking demo
      </footer>
    </>
  );
}

export default Layout;
