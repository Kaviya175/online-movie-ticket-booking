import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import MoviePoster from "../components/MoviePoster.jsx";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      const { data } = await api.get("/movies", { params: { search } });
      setMovies(data);
      setLoading(false);
    }, 250);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <section className="page">
      <div className="sectionHeader">
        <div>
          <p className="eyebrow">Now showing</p>
          <h2>Movies</h2>
        </div>
        <label className="searchBox">
          <Search size={18} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search movies" />
        </label>
      </div>

      {loading ? (
        <p className="muted">Loading movies...</p>
      ) : (
        <div className="movieGrid">
          {movies.map((movie) => (
            <Link className="movieCard" key={movie._id} to={`/movies/${movie._id}`}>
              <MoviePoster src={movie.posterUrl} alt={movie.title} />
              <div>
                <h3>{movie.title}</h3>
                <p>{movie.genre} • {movie.language}</p>
                <span>{movie.rating}/10</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
