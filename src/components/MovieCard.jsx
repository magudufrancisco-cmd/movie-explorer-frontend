import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div className="col-md-3 mb-3">
      <div className="card h-100">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"}
          alt={movie.Title}
          className="card-img-top"
        />

        <div className="card-body">
          <h5 className="card-title">{movie.Title}</h5>
          <p className="card-text">{movie.Year}</p>

          <Link to={`/details/${movie.imdbID}`} className="btn btn-dark">
            Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;