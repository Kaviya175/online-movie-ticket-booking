import { Clock, MapPin, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api.js";
import MoviePoster from "../components/MoviePoster.jsx";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);

  useEffect(() => {
    async function loadMovie() {
      const [movieResponse, showResponse] = await Promise.all([
        api.get(`/movies/${id}`),
        api.get("/shows", { params: { movie: id } })
      ]);
      setMovie(movieResponse.data);
      setShows(showResponse.data);
    }

    loadMovie();
  }, [id]);

  if (!movie) return <p className="page muted">Loading movie...</p>;

  return (
    <section className="detailsLayout">
      <MoviePoster className="posterLarge" src={movie.posterUrl} alt={movie.title} />
      <div className="detailsContent">
        <p className="eyebrow">{movie.genre} • {movie.language}</p>
        <h2>{movie.title}</h2>
        <p>{movie.description}</p>
        <div className="metaRow">
          <span><Clock size={18} /> {movie.durationMinutes} min</span>
          <span><Star size={18} /> {movie.rating}/10</span>
        </div>
        <h3>Available Shows</h3>
        <div className="showList">
          {shows.map((show) => (
            <div className="showItem" key={show._id}>
              <div>
                <strong>{show.theatre.name}</strong>
                <span><MapPin size={16} /> {show.theatre.city}</span>
              </div>
              <div>
                <strong>{new Date(show.startsAt).toLocaleString()}</strong>
                <span>Rs. {show.price}</span>
              </div>
              <Link className="button primary" to={`/shows/${show._id}/seats`}>
                Select Seats
              </Link>
            </div>
          ))}
          {shows.length === 0 && <p className="muted">No shows scheduled yet.</p>}
        </div>
      </div>
    </section>
  );
}
