import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

interface Review {
  description: string;
  rating: number;
  createdBy: string;
}

interface Movie {
  id: number;
  title: string;
  synopsis: string;
  runtime: number;
  releaseDate: string;
  imageUrl: string;
  reviews: Review[];
}

function MovieDetails() {
  const { id } = useParams<{ id: string }>();

  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError("");
    setMovie(null);

    fetch(`https://localhost:7185/api/movies/${id}`, {
      signal: controller.signal
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load movie details.");
        }

        return response.json();
      })
      .then((data: Movie) => {
        setMovie(data);
      })
      .catch((error: Error) => {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <p>Loading movie details...</p>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">
          {error || "Movie not found."}
        </div>

        <Link to="/" className="btn btn-primary">
          Back to Movies
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-4 mb-5">

      <Link to="/" className="btn btn-secondary mb-4">
        Back to Movies
      </Link>

      <div className="row g-4">

        <div className="col-md-4">
          <img
              src={movie.imageUrl}
              alt={movie.title}
              width={200}
            />
        </div>

        <div className="col-md-8">

          <h1 className="mb-4">
            {movie.title}
          </h1>

          <h4>Synopsis</h4>

          <p className="lead">
            {movie.synopsis}
          </p>

          <div className="card mt-4">
            <div className="card-body">

              <h5 className="card-title mb-3">
                Movie Information
              </h5>

              <p>
                <strong>Movie ID:</strong> {movie.id}
              </p>

              <p>
                <strong>Runtime:</strong> {movie.runtime} minutes
              </p>

              <p>
                <strong>Release Date:</strong>{" "}
                {new Date(movie.releaseDate).toLocaleDateString()}
              </p>

            </div>
          </div>

        </div>
      </div>

      <hr className="my-5" />

      <h2 className="mb-4">
        Critic Reviews
      </h2>

      {movie.reviews.length === 0 ? (
        <p>No published reviews available.</p>
      ) : (
        <div className="row g-4">

          {movie.reviews.map((review, index) => (
            <div
              key={index}
              className="col-md-6 col-lg-4"
            >

              <div className="card h-100 shadow-sm">

                <div className="card-body">

                  

                  <p className="text-muted">
                    {review.rating}/5
                  </p>

                  <p className="card-text">
                    {review.description}
                  </p>

                </div>

                <div className="card-footer">
                  <small className="text-muted">
                    Reviewed by: {review.createdBy}
                  </small>
                </div>

              </div>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default MovieDetails;