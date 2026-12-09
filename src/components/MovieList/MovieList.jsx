import MovieCard from '../MovieCard/MovieCard';
import './MovieList.css';

function MovieList({ movies }) {
  if (movies.length === 0) {
    return (
      <div className="movie-list__empty">
        <h3 className="movie-list__empty-title">Пока ничего не найдено</h3>
        <p className="movie-list__empty-text">
          Введите название фильма или сериала в поле поиска.
        </p>
      </div>
    );
  }

  return (
    <ul className="movie-list">
      {movies.map((movie) => (
        <li key={movie.imdbID}>
          <MovieCard movie={movie} />
        </li>
      ))}
    </ul>
  );
}

export default MovieList;
