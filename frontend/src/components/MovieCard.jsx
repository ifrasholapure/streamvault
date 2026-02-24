/**
 * MovieCard - Glassmorphism card with hover animation
 */
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ImageWithFallback from './ImageWithFallback';
import { getFallbackForGenre } from '../constants/images';

const MovieCard = ({ movie, showProgress = false, progress = 0 }) => {
  const fallback = getFallbackForGenre(movie?.genre?.[0]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05, y: -8 }}
      transition={{ duration: 0.2 }}
      className="flex-shrink-0 w-[160px] md:w-[200px] lg:w-[240px] group"
    >
      <Link to={`/movie/${movie._id}`}>
        <div className="relative overflow-hidden rounded-lg glass-card aspect-[2/3] img-container img-container--poster img-overlay">
          <ImageWithFallback
            src={movie.thumbnail || movie.poster}
            alt={movie.title}
            fallback={fallback}
            className="img-thumbnail w-full h-full object-cover transition duration-300 group-hover:scale-110"
            loading="lazy"
          />
          {showProgress && progress > 0 && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700">
              <div
                className="h-full bg-netflix-red"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
            <h3 className="font-semibold text-sm line-clamp-2">{movie.title}</h3>
            <p className="text-xs text-gray-400 mt-1">{movie.year} • {movie.genre?.[0] || 'Movie'}</p>
            <div className="flex gap-2 mt-2">
              <span className="text-yellow-400">★</span>
              <span className="text-sm">{movie.rating?.toFixed(1) || 'N/A'}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default MovieCard;
