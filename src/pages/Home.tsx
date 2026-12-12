import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Movie {
  id: number;
  title: string;
  imageUrl: string;
  averageRating: number | null;
}

function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://localhost:7185/api/movies")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load movies.");
        }

        return response.json();
      })
      .then((data: Movie[]) => {
        setMovies(data);
      })
      .catch((error) => {
        console.error(error);
        setError("Unable to load movies.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading movies...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h2>Movies</h2>

      <div className="movie-list">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.id}>
            <Link to={`/movie/${movie.id}`}>
              <img
              src={movie.imageUrl}
              alt={movie.title}
              width={200}
              />

              <div className="movie-title">
                {movie.title}
              </div>

              <div className="movie-rating">
                {movie.averageRating != null
                  ? ` ${movie.averageRating.toFixed(1)}/5`
                  : "Not Yet Rated"}
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;