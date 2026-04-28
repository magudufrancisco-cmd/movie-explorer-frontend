import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../services/api";

function Details() {
  const { id } = useParams();
  const [movie, setMovie] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      const data = await getMovieDetails(id);
      setMovie(data);
    };

    fetchData();
  }, [id]);

  return (
    <div className="container mt-4">
      <h2>{movie.Title}</h2>
      <img src={movie.Poster} alt="" />
      <p>{movie.Plot}</p>
      <p><b>Genre:</b> {movie.Genre}</p>
      <p><b>Year:</b> {movie.Year}</p>
    </div>
  );
}

export default Details;