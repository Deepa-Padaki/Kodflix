const API_KEY = '9d279d1e';
const BASE_URL = 'https://www.omdbapi.com/';

export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
  Plot?: string;
  Genre?: string;
  Rated?: string;
  Runtime?: string;
  imdbRating?: string;
}

export interface MovieSearchResponse {
  Search: Movie[];
  totalResults: string;
  Response: string;
}

export const fetchMoviesBySearch = async (query: string): Promise<Movie[]> => {
  try {
    const response = await fetch(`${BASE_URL}?s=${encodeURIComponent(query)}&apikey=${API_KEY}`);
    const data: MovieSearchResponse = await response.json();
    
    if (data.Response === 'True' && data.Search) {
      return data.Search;
    }
    return [];
  } catch (error) {
    console.error('Error fetching movies:', error);
    return [];
  }
};

export const fetchMovieDetails = async (imdbID: string): Promise<Movie | null> => {
  try {
    const response = await fetch(`${BASE_URL}?i=${imdbID}&apikey=${API_KEY}`);
    const data = await response.json();
    
    if (data.Response === 'True') {
      return data;
    }
    return null;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
};

// Predefined movie categories with search queries
export const MOVIE_CATEGORIES = [
  { title: 'Trending Now', query: 'action' },
  { title: 'Popular on Netflix', query: 'marvel' },
  { title: 'New Releases', query: '2024' },
  { title: 'Action & Adventure', query: 'adventure' },
  { title: 'Sci-Fi Movies', query: 'sci-fi' },
  { title: 'Comedy', query: 'comedy' },
  { title: 'Horror', query: 'horror' },
  { title: 'Drama', query: 'drama' },
];
