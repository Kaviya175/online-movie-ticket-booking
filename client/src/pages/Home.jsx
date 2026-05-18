import { ArrowRight, CalendarDays, ShieldCheck, Sofa } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <div className="heroCopy">
        <p className="eyebrow">Online booking platform</p>
        <h1>CineBook</h1>
        <p>
          Browse current movies, select show timings, choose seats, and confirm tickets in one smooth booking flow.
        </p>
        <Link className="button primary" to="/movies">
          Browse Movies
          <ArrowRight size={18} />
        </Link>
      </div>
      <div className="featureStrip" aria-label="Application highlights">
        <div>
          <CalendarDays size={22} />
          <strong>Live Shows</strong>
          <span>Movie-wise theatre schedules</span>
        </div>
        <div>
          <Sofa size={22} />
          <strong>Seat Picker</strong>
          <span>Booked seats are locked</span>
        </div>
        <div>
          <ShieldCheck size={22} />
          <strong>Secure Login</strong>
          <span>JWT and password hashing</span>
        </div>
      </div>
    </section>
  );
}
