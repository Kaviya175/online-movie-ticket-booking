import { Armchair, CreditCard, Smartphone, Wallet } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api.js";

const rows = ["A", "B", "C", "D", "E", "F"];
const seats = rows.flatMap((row) => Array.from({ length: 10 }, (_, index) => `${row}${index + 1}`));

export default function SeatSelection() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(null);
  const [selected, setSelected] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    api.get(`/shows/${id}`).then(({ data }) => setShow(data));
  }, [id]);

  const bookedSeatSet = useMemo(() => new Set(show?.bookedSeats || []), [show]);
  const total = selected.length * (show?.price || 0);

  function toggleSeat(seat) {
    if (bookedSeatSet.has(seat)) return;
    setSelected((current) =>
      current.includes(seat) ? current.filter((item) => item !== seat) : [...current, seat]
    );
  }

  async function confirmBooking() {
    setError("");
    setProcessing(true);
    try {
      const { data } = await api.post("/bookings", { showId: id, seats: selected, paymentMethod });
      navigate("/booking-confirmation", { state: { booking: data } });
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed");
    } finally {
      setProcessing(false);
    }
  }

  if (!show) return <p className="page muted">Loading seats...</p>;

  return (
    <section className="seatPage">
      <div className="sectionHeader">
        <div>
          <p className="eyebrow">{show.theatre.name}</p>
          <h2>{show.movie.title}</h2>
          <p>{new Date(show.startsAt).toLocaleString()}</p>
        </div>
        <div className="priceBox">
          <span>Total</span>
          <strong>Rs. {total}</strong>
        </div>
      </div>

      <div className="screen">Screen</div>

      <div className="seatGrid">
        {seats.map((seat) => {
          const isBooked = bookedSeatSet.has(seat);
          const isSelected = selected.includes(seat);

          return (
            <button
              key={seat}
              className={`seat ${isBooked ? "booked" : ""} ${isSelected ? "selected" : ""}`}
              onClick={() => toggleSeat(seat)}
              disabled={isBooked}
              title={isBooked ? "Booked" : `Seat ${seat}`}
            >
              <Armchair size={15} />
              {seat}
            </button>
          );
        })}
      </div>

      <div className="legend">
        <span><i className="dot available" /> Available</span>
        <span><i className="dot selected" /> Selected</span>
        <span><i className="dot booked" /> Booked</span>
      </div>

      <section className="paymentPanel">
        <div>
          <p className="eyebrow">Online Payment</p>
          <h3>Choose Payment Method</h3>
        </div>
        <div className="paymentOptions">
          {[
            { label: "UPI", icon: Smartphone },
            { label: "Card", icon: CreditCard },
            { label: "Net Banking", icon: CreditCard },
            { label: "Wallet", icon: Wallet }
          ].map((method) => {
            const Icon = method.icon;
            return (
              <button
                type="button"
                key={method.label}
                className={`paymentOption ${paymentMethod === method.label ? "active" : ""}`}
                onClick={() => setPaymentMethod(method.label)}
              >
                <Icon size={18} />
                {method.label}
              </button>
            );
          })}
        </div>
        <div className="paymentSummary">
          <span>Seats: {selected.length ? selected.join(", ") : "None selected"}</span>
          <strong>Pay Rs. {total}</strong>
        </div>
      </section>

      {error && <p className="error">{error}</p>}

      <button className="button primary checkout" onClick={confirmBooking} disabled={selected.length === 0 || processing}>
        {processing ? "Processing Payment..." : "Pay and Confirm Ticket"}
      </button>
    </section>
  );
}
