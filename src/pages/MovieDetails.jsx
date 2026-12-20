
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const API_KEY = process.env.REACT_APP_OMDB_API_KEY;

function MovieDetails() {

  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {

    const controller = new AbortController();

    const getMovie = async () => {

      setLoading(true);
      setError('');

      try {

        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`,
          { signal: controller.signal }
        );

        const data = await response.json();

        if (data.Response === 'True') {
          setMovie(data);
        } else {
          setError(data.Error);
        }

      } catch (err) {

        if (err.name !== 'AbortError') {
          setError('Something went wrong!');
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }

    };

    getMovie();

    return () => controller.abort();

  }, [id]);

  if (loading) return <h2>Loading...</h2>;

  if (error) return <h2>{error}</h2>;

  if (!movie) return <h2>Movie not found</h2>;

  return (

    <div className="movie-details">

      <h1>{movie.Title}</h1>

      <img
        src={movie.Poster}
        alt={movie.Title}
        width="250"
      />

      <p><strong>Year:</strong> {movie.Year}</p>

      <p><strong>Genre:</strong> {movie.Genre}</p>

      <p><strong>Director:</strong> {movie.Director}</p>

      <p><strong>Actors:</strong> {movie.Actors}</p>

      <p><strong>Rating:</strong> {movie.imdbRating}</p>

      <p><strong>Plot:</strong> {movie.Plot}</p>

    </div>

  );

}

export default MovieDetails;
