import { useEffect, useState } from "react";
import { searchMovies } from "../services/api";
import MovieCard from "../components/MovieCard";

function List() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const loadMovies = async () => {
      const data = await searchMovies("Batman");
      setMovies(data.Search || []);
    };

    loadMovies();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Popular Movies</h2>

      <div className="row">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default List;