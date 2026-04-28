import { useState } from "react";
import { searchMovies } from "../services/api";
import MovieCard from "../components/MovieCard";

function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [message, setMessage] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();

    if (query.trim() === "") {
      setMessage("Please enter a movie name.");
      return;
    }

    const data = await searchMovies(query);

    if (data.Response === "True") {
      setMovies(data.Search);
      setMessage("");
    } else {
      setMovies([]);
      setMessage(data.Error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Search Movies</h2>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Enter movie name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button type="submit" className="btn btn-primary">
          Search
        </button>
      </form>

      {message && <p className="text-danger mt-3">{message}</p>}

      <div className="row mt-3">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Search;