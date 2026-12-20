
import { useState } from 'react';

import SearchForm from '../components/SearchForm';
import MovieCard from '../components/MovieCard';

function Movies() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_KEY = process.env.REACT_APP_OMDB_API_KEY;

  function handleSearch(e) {
    e.preventDefault();

    if (search.trim() === '') {
      setError('Please enter a movie name');
      return;
    }

    setLoading(true);
    setError('');
    setMovies([]);

    fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(search.trim())}`
    )
      .then((response) => response.json())
      .then((data) => {
        if (data.Response === 'True') {
          setMovies(data.Search);
        } else {
          setError(data.Error);
        }
      })
      .catch(() => {
        setError('Something went wrong');
      })
      .finally(() => {
        setLoading(false);
      });
  }

  return (
    <div className="movies-page">
      <h1>Search Movies</h1>

      <SearchForm
        search={search}
        setSearch={setSearch}
        handleSearch={handleSearch}
      />

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      <div className="movies-container">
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

export default Movies;
