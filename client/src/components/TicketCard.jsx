import { CalendarDays, Clapperboard, MapPin, ReceiptText } from "lucide-react";

export default function TicketCard({ booking }) {
  const ticketNumber = booking.ticketNumber || `CB-${booking._id?.slice(-8)?.toUpperCase() || "TICKET"}`;
  const paymentMethod = booking.paymentMethod || "Online";
  const paymentStatus = booking.paymentStatus || "paid";
  const paymentReference = booking.paymentReference || "Generated before payment reference tracking";

  return (
    <article className="ticketCard">
      <div className="ticketMain">
        <p className="eyebrow">E-Ticket</p>
        <h2>{booking.show.movie.title}</h2>
        <div className="ticketInfoGrid">
          <span><Clapperboard size={18} /> {booking.show.theatre.name}</span>
          <span><MapPin size={18} /> {booking.show.theatre.city}</span>
          <span><CalendarDays size={18} /> {new Date(booking.show.startsAt).toLocaleString()}</span>
          <span><ReceiptText size={18} /> {ticketNumber}</span>
        </div>
        <div className="ticketSeats">
          <span>Seats</span>
          <strong>{booking.seats.join(", ")}</strong>
        </div>
        <div className="paymentLine">
          <span>{paymentMethod} payment</span>
          <strong>{paymentStatus}</strong>
        </div>
        <div className="paymentLine">
          <span>Reference</span>
          <strong>{paymentReference}</strong>
        </div>
      </div>
      <div className="ticketStub">
        <div className="qrMock" aria-label="Ticket QR code">
          {ticketNumber.slice(-6).split("").map((char, index) => (
            <i key={`${char}-${index}`} />
          ))}
        </div>
        <span>Total</span>
        <strong>Rs. {booking.totalAmount}</strong>
      </div>
    </article>
  );
}
