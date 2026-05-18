import { CheckCircle2 } from "lucide-react";
import { Link, Navigate, useLocation } from "react-router-dom";
import TicketCard from "../components/TicketCard.jsx";

export default function BookingConfirmation() {
  const { state } = useLocation();
  const booking = state?.booking;

  if (!booking) return <Navigate to="/movies" replace />;

  return (
    <section className="confirmation">
      <CheckCircle2 size={52} />
      <h2>Payment Successful</h2>
      <p>Your ticket is ready.</p>
      <TicketCard booking={booking} />
      <div className="actionRow">
        <button className="button ghost" onClick={() => window.print()}>Print Ticket</button>
        <Link className="button primary" to="/bookings">View My Bookings</Link>
      </div>
    </section>
  );
}
