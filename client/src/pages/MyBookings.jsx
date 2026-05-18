import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadBookings() {
    const { data } = await api.get("/bookings/mine");
    setBookings(data);
  }

  useEffect(() => {
    loadBookings();
  }, []);

  async function cancelTicket(bookingId) {
    const shouldCancel = window.confirm("Cancel this ticket and process refund?");
    if (!shouldCancel) return;

    setMessage("");
    setError("");

    try {
      const { data } = await api.patch(`/bookings/${bookingId}/cancel`);
      setMessage(`Ticket cancelled. Refund processed: ${data.refundReference}`);
      loadBookings();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to cancel ticket");
    }
  }

  return (
    <section className="page">
      <div className="sectionHeader">
        <div>
          <p className="eyebrow">Account</p>
          <h2>My Bookings</h2>
        </div>
      </div>
      <div className="bookingList">
        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}
        {bookings.map((booking) => (
          <div className="bookingRow" key={booking._id}>
            <div>
              <strong>{booking.show.movie.title}</strong>
              <span>{booking.show.theatre.name} • {new Date(booking.show.startsAt).toLocaleString()}</span>
            </div>
            <div>
              <strong>{booking.seats.join(", ")}</strong>
              <span>Rs. {booking.totalAmount} • {booking.paymentStatus || "paid"} • {booking.status}</span>
              {booking.refundReference && <span>Refund: {booking.refundReference}</span>}
            </div>
            <div className="bookingActions">
              <Link className="button ghost" to="/booking-confirmation" state={{ booking }}>
                View Ticket
              </Link>
              {booking.status !== "cancelled" && (
                <button className="dangerButton" type="button" onClick={() => cancelTicket(booking._id)}>
                  Cancel Ticket
                </button>
              )}
            </div>
          </div>
        ))}
        {bookings.length === 0 && <p className="muted">No bookings yet.</p>}
      </div>
    </section>
  );
}
