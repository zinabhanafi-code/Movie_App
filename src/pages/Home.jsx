
import { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard';

const API_KEY = process.env.REACT_APP_OMDB_API_KEY;

const ids = [
  'tt0111161',
  'tt0068646',
  'tt0468569',
  'tt0167260'
];

function Home() {

  const [movies, setMovies] = useState([]);

  useEffect(() => {

    const controller = new AbortController();

    const getMovies = async () => {
      try {

        const results = await Promise.all(
          ids.map(async (id) => {

            const response = await fetch(
              `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`,
              { signal: controller.signal }
            );

            return response.json();

          })
        );

        setMovies(
          results.filter((movie) => movie.Response === 'True')
        );

      } catch (error) {

        if (error.name !== 'AbortError') {
          console.log(error);
        }

      }
    };

    getMovies();

    return () => controller.abort();

  }, []);

  return (
    <div>

      <h1>Trending Movies</h1>

      <div className="home">

        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
          />
        ))}

      </div>

    </div>
  );
}

export default Home;
