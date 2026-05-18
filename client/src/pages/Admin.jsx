import { PlusCircle, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../api.js";

const emptyMovie = {
  title: "",
  description: "",
  genre: "",
  language: "",
  durationMinutes: 120,
  releaseDate: "",
  posterUrl: "",
  rating: 7
};

const emptyShow = {
  movie: "",
  theatre: "",
  startsAt: "",
  price: 180
};

export default function Admin() {
  const [movies, setMovies] = useState([]);
  const [theatres, setTheatres] = useState([]);
  const [shows, setShows] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState(emptyMovie);
  const [showForm, setShowForm] = useState(emptyShow);
  const [message, setMessage] = useState("");
  const [showMessage, setShowMessage] = useState("");

  async function loadData() {
    const [movieResponse, theatreResponse, showResponse, bookingResponse] = await Promise.all([
      api.get("/movies"),
      api.get("/theatres"),
      api.get("/shows"),
      api.get("/bookings")
    ]);
    setMovies(movieResponse.data);
    setTheatres(theatreResponse.data);
    setShows(showResponse.data);
    setBookings(bookingResponse.data);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function addMovie(event) {
    event.preventDefault();
    await api.post("/movies", form);
    setForm(emptyMovie);
    setMessage("Movie added successfully");
    loadData();
  }

  async function addShow(event) {
    event.preventDefault();
    await api.post("/shows", showForm);
    setShowForm(emptyShow);
    setShowMessage("Show scheduled successfully");
    loadData();
  }

  async function deleteMovie(movieId) {
    const shouldDelete = window.confirm("Delete this movie from the listing?");
    if (!shouldDelete) return;

    await api.delete(`/movies/${movieId}`);
    setMessage("Movie deleted successfully");
    loadData();
  }

  return (
    <section className="adminPage">
      <div className="sectionHeader">
        <div>
          <p className="eyebrow">Admin</p>
          <h2>Dashboard</h2>
        </div>
      </div>

      <form className="adminForm" onSubmit={addMovie}>
        <h3><PlusCircle size={20} /> Add Movie</h3>
        {message && <p className="success">{message}</p>}
        <input placeholder="Title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
        <input placeholder="Genre" value={form.genre} onChange={(event) => setForm({ ...form, genre: event.target.value })} />
        <input placeholder="Language" value={form.language} onChange={(event) => setForm({ ...form, language: event.target.value })} />
        <input type="number" placeholder="Duration" value={form.durationMinutes} onChange={(event) => setForm({ ...form, durationMinutes: Number(event.target.value) })} />
        <input type="number" min="0" max="10" step="0.1" placeholder="Rating out of 10" value={form.rating} onChange={(event) => setForm({ ...form, rating: Number(event.target.value) })} />
        <input type="date" value={form.releaseDate} onChange={(event) => setForm({ ...form, releaseDate: event.target.value })} />
        <input placeholder="Poster URL" value={form.posterUrl} onChange={(event) => setForm({ ...form, posterUrl: event.target.value })} />
        <textarea placeholder="Description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
        <button className="button primary" type="submit">Add Movie</button>
      </form>

      <form className="adminForm" onSubmit={addShow}>
        <h3><PlusCircle size={20} /> Schedule Show</h3>
        {showMessage && <p className="success">{showMessage}</p>}
        <select value={showForm.movie} onChange={(event) => setShowForm({ ...showForm, movie: event.target.value })} required>
          <option value="">Select movie</option>
          {movies.map((movie) => (
            <option value={movie._id} key={movie._id}>{movie.title}</option>
          ))}
        </select>
        <select value={showForm.theatre} onChange={(event) => setShowForm({ ...showForm, theatre: event.target.value })} required>
          <option value="">Select theatre</option>
          {theatres.map((theatre) => (
            <option value={theatre._id} key={theatre._id}>{theatre.name} - {theatre.city}</option>
          ))}
        </select>
        <input type="datetime-local" value={showForm.startsAt} onChange={(event) => setShowForm({ ...showForm, startsAt: event.target.value })} required />
        <input type="number" placeholder="Ticket Price" value={showForm.price} onChange={(event) => setShowForm({ ...showForm, price: Number(event.target.value) })} required />
        <button className="button primary" type="submit">Schedule Show</button>
      </form>

      <div className="adminColumns">
        <section>
          <h3>Movies</h3>
          {movies.map((movie) => (
            <div className="compactRow" key={movie._id}>
              <div>
                <strong>{movie.title}</strong>
                <span>{movie.genre} • {movie.language}</span>
              </div>
              <button className="dangerButton" type="button" onClick={() => deleteMovie(movie._id)} title="Delete movie">
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          ))}
        </section>
        <section>
          <h3>Shows</h3>
          {shows.map((show) => (
            <div className="compactRow" key={show._id}>
              <strong>{show.movie.title}</strong>
              <span>{show.theatre.name} • {new Date(show.startsAt).toLocaleString()} • Rs. {show.price}</span>
            </div>
          ))}
        </section>
        <section>
          <h3>Bookings</h3>
          {bookings.map((booking) => (
            <div className="compactRow" key={booking._id}>
              <strong>{booking.user.name}</strong>
              <span>{booking.show.movie.title} • {booking.seats.join(", ")}</span>
            </div>
          ))}
        </section>
      </div>
    </section>
  );
}
