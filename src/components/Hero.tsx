import { useState, useEffect } from 'react';
import { fetchMovieDetails, type Movie } from '../services/omdbApi';

const Hero = () => {
  const [featuredMovie, setFeaturedMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadFeaturedMovie = async () => {
      // Using a popular movie ID for the featured section
      const movie = await fetchMovieDetails('tt3896198'); // Guardians of the Galaxy Vol. 2
      if (movie) {
        setFeaturedMovie(movie);
      }
      setIsLoading(false);
    };

    loadFeaturedMovie();
  }, []);

  if (isLoading || !featuredMovie) {
    return <div className="hero-loading">Loading...</div>;
  }

  const posterUrl = featuredMovie.Poster !== 'N/A' 
    ? featuredMovie.Poster 
    : 'https://via.placeholder.com/800x1200/2a2a2a/ffffff?text=No+Image';

  return (
    <div className="hero" style={{
      backgroundImage: `linear-gradient(to bottom, rgba(20,20,20,0) 0%, rgba(20,20,20,0.8) 60%, #141414 100%), url(${posterUrl})`
    }}>
      <div className="hero-content">
        <h1 className="hero-title">{featuredMovie.Title}</h1>
        <div className="hero-meta">
          <span className="hero-rating">{featuredMovie.imdbRating} Rating</span>
          <span className="hero-year">{featuredMovie.Year}</span>
          <span className="hero-runtime">{featuredMovie.Runtime}</span>
        </div>
        <p className="hero-description">{featuredMovie.Plot}</p>
        <div className="hero-buttons">
          <button className="hero-button play">
            <span className="button-icon">▶</span>
            Play
          </button>
          <button className="hero-button more-info">
            <span className="button-icon">ℹ</span>
            More Info
          </button>
        </div>
        <div className="hero-genre">
          {featuredMovie.Genre?.split(', ').map((genre, index) => (
            <span key={index} className="genre-tag">{genre}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
