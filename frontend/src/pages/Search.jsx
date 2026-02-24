/**
 * Search - Debounced search with filters
 */
import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { moviesAPI } from '../services/api';
import MovieCard from '../components/MovieCard';

const GENRES = ['All', 'Action', 'Drama', 'Comedy', 'Thriller', 'Horror', 'Romance', 'Sci-Fi'];
const YEARS = ['All', 2024, 2023, 2022, 2021, 2020, 2019, 2018];

const Search = () => {
  const [searchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQ);
  const [genre, setGenre] = useState('All');
  const [year, setYear] = useState('All');
  const [rating, setRating] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const search = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (query) params.q = query;
      if (genre !== 'All') params.genre = genre;
      if (year !== 'All') params.year = year;
      if (rating) params.rating = parseFloat(rating);

      const res = query
        ? await moviesAPI.search(params)
        : await moviesAPI.getAll(params);
      setMovies(res.data.movies || []);
    } catch (e) {
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, [query, genre, year, rating]);

  useEffect(() => {
    const timer = setTimeout(search, 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    setQuery(initialQ);
  }, [initialQ]);

  return (
    <div className="min-h-screen pt-24 px-4 md:px-8 pb-20">
      <h1 className="text-3xl font-bold mb-6">Search</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search movies and series..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 px-4 py-3 bg-netflix-gray rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-netflix-red"
        />
        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="px-4 py-3 bg-netflix-gray rounded text-white focus:outline-none focus:ring-2 focus:ring-netflix-red"
        >
          {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="px-4 py-3 bg-netflix-gray rounded text-white focus:outline-none focus:ring-2 focus:ring-netflix-red"
        >
          {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
        </select>
        <input
          type="number"
          placeholder="Min rating"
          min="0"
          max="10"
          step="0.5"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="w-32 px-4 py-3 bg-netflix-gray rounded text-white focus:outline-none focus:ring-2 focus:ring-netflix-red"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><div className="w-12 h-12 border-4 border-netflix-red border-t-transparent rounded-full animate-spin" /></div>
      ) : movies.length === 0 ? (
        <p className="text-gray-400">No results found. Try different filters.</p>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
        >
          {movies.map((m) => (
            <MovieCard key={m._id} movie={m} />
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default Search;
