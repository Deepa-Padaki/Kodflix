import { useState, useEffect, useRef } from 'react';
import { fetchMoviesBySearch, type Movie } from '../services/omdbApi';

interface MovieRowProps {
  title: string;
  query: string;
}

const MovieRow = ({ title, query }: MovieRowProps) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [scrollPosition, setScrollPosition] = useState(0);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadMovies = async () => {
      setIsLoading(true);
      const fetchedMovies = await fetchMoviesBySearch(query);
      setMovies(fetchedMovies.filter(m => m.Poster !== 'N/A'));
      setIsLoading(false);
    };

    loadMovies();
  }, [query]);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const scrollAmount = 300 * 4; // Scroll by 4 movie cards
      const newPosition = direction === 'left' 
        ? Math.max(0, scrollPosition - scrollAmount)
        : scrollPosition + scrollAmount;
      
      rowRef.current.scrollTo({
        left: newPosition,
        behavior: 'smooth'
      });
      setScrollPosition(newPosition);
    }
  };

  if (isLoading) {
    return (
      <div className="movie-row">
        <h2 className="row-title">{title}</h2>
        <div className="movie-row-loading">Loading...</div>
      </div>
    );
  }

  if (movies.length === 0) {
    return null;
  }

  return (
    <div className="movie-row">
      <h2 className="row-title">{title}</h2>
      <div className="movie-row-container">
        <button 
          className="scroll-button left"
          onClick={() => scroll('left')}
          style={{ opacity: scrollPosition > 0 ? 1 : 0 }}
        >
          ‹
        </button>
        <div className="movie-row-slider" ref={rowRef}>
          {movies.map((movie) => (
            <div key={movie.imdbID} className="movie-card">
              <img 
                src={movie.Poster} 
                alt={movie.Title}
                className="movie-poster"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/200x300/2a2a2a/ffffff?text=No+Image';
                }}
              />
              <div className="movie-card-overlay">
                <h3 className="movie-card-title">{movie.Title}</h3>
                <p className="movie-card-year">{movie.Year}</p>
                <div className="movie-card-actions">
                  <button className="action-button play">▶</button>
                  <button className="action-button add">+</button>
                  <button className="action-button like">👍</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button 
          className="scroll-button right"
          onClick={() => scroll('right')}
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default MovieRow;
