
import { useState } from 'react';

import SearchForm from '../components/SearchForm';
import MovieCard from '../components/MovieCard';

function Movies() {

  const [movies, setMovies] = useState([]);

  const [search, setSearch] = useState('');

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState('');

  const API_KEY = 'YOUR_API_KEY';

  function handleSearch(e) {

    e.preventDefault();

    if (search.trim() === '') {
      setError('Please enter a movie name');
      return;
    }

    setLoading(true);

    setError('');

    setMovies([]);

    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`)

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
    <div>

      <h1>Search Movies</h1>

      <SearchForm
        search={search}
        setSearch={setSearch}
        handleSearch={handleSearch}
      />

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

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
