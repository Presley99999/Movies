import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Movie {
    id: number;
    title: string;
}

function Home() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://localhost:7185/api/movies")
        .then((response) => response.json())
        .then((data) => {
          setMovies(data);  
          setLoading(false);
        })
        .catch((error) => {
           console.error(error);
            setLoading(false);
        });
    }, []);

    return (
        <div>
            <h2>Movies</h2>

            {movies.map((movie) => (
              <div key={movie.id}>
                  <Link to={`/movie/${movie.id}`}>
                    {movie.title}
                  </Link>
                </div>
            ))}
        </div>
    );
}




export default Home;