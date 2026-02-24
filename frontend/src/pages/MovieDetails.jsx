/**
 * MovieDetails - Full movie/series info with trailer, play, watchlist
 */
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useProfile } from '../context/ProfileContext';
import { moviesAPI, profilesAPI } from '../services/api';
import ImageWithFallback from '../components/ImageWithFallback';
import { IMAGES } from '../constants/images';

const MovieDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { selectedProfile } = useProfile();
  const [movie, setMovie] = useState(null);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    moviesAPI.getById(id)
      .then((res) => setMovie(res.data.movie))
      .catch(() => setMovie(null))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (user && selectedProfile && movie) {
      const inList = selectedProfile.watchlist?.some((m) => (typeof m === 'object' ? m._id : m) === movie._id);
      const l = selectedProfile.liked?.some((m) => (typeof m === 'object' ? m._id : m) === movie._id);
      const d = selectedProfile.disliked?.some((m) => (typeof m === 'object' ? m._id : m) === movie._id);
      setInWatchlist(!!inList);
      setLiked(!!l);
      setDisliked(!!d);
    }
  }, [user, selectedProfile, movie]);

  const toggleWatchlist = async () => {
    if (!user || !selectedProfile) return;
    try {
      const res = await profilesAPI.toggleWatchlist(selectedProfile._id, movie._id);
      setInWatchlist(res.data.inWatchlist);
      // Refresh profile context
    } catch (e) {
      console.error(e);
    }
  };

  const rate = async (action) => {
    if (!user || !selectedProfile) return;
    try {
      const res = await profilesAPI.rateMovie(selectedProfile._id, movie._id, action);
      setLiked(res.data.liked);
      setDisliked(res.data.disliked);
    } catch (e) {
      console.error(e);
    }
  };

  const playUrl = movie?.type === 'series' && movie?.episodes?.length
    ? `/watch/${id}/1/1`
    : `/watch/${id}`;

  if (loading) return <div className="min-h-screen pt-24 flex justify-center"><div className="w-12 h-12 border-4 border-netflix-red border-t-transparent rounded-full animate-spin" /></div>;
  if (!movie) return <div className="min-h-screen pt-24 text-center">Movie not found</div>;

  return (
    <div className="min-h-screen">
      {/* Banner */}
      <div className="relative h-[50vh] min-h-[400px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${movie.banner || movie.poster})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-netflix-black to-transparent" />
      </div>

      <div className="relative -mt-32 max-w-7xl mx-auto px-4 md:px-8 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row gap-8"
        >
          <ImageWithFallback
            src={movie.poster}
            alt={movie.title}
            className="img-poster w-48 md:w-64 rounded-lg shadow-2xl flex-shrink-0"
            loading="eager"
          />
          <div className="flex-1">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">{movie.title}</h1>
            <div className="flex flex-wrap gap-2 text-gray-400 text-sm mb-4">
              <span>{movie.year}</span>
              <span>•</span>
              <span>{movie.genre?.join(', ')}</span>
              <span>•</span>
              <span>★ {movie.rating?.toFixed(1) || 'N/A'}</span>
              {movie.duration > 0 && <span>• {Math.floor(movie.duration / 60)}h {movie.duration % 60}m</span>}
            </div>
            <p className="text-gray-300 mb-6">{movie.description}</p>
            {movie.director && <p className="text-sm text-gray-400 mb-1">Director: {movie.director}</p>}
            {movie.cast?.length > 0 && (
              <p className="text-sm text-gray-400 mb-6">Cast: {movie.cast.join(', ')}</p>
            )}

            <div className="flex flex-wrap gap-3">
              <Link
                to={playUrl}
                className="px-6 py-3 bg-white text-black font-semibold rounded flex items-center gap-2 hover:bg-gray-200 transition"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                Play
              </Link>
              {movie.trailerUrl && (
                <button
                  onClick={() => setShowTrailer(true)}
                  className="px-6 py-3 bg-white/20 backdrop-blur rounded flex items-center gap-2 hover:bg-white/30 transition"
                >
                  Trailer
                </button>
              )}
              {user && selectedProfile && (
                <>
                  <button
                    onClick={toggleWatchlist}
                    className="px-6 py-3 bg-white/20 backdrop-blur rounded flex items-center gap-2 hover:bg-white/30 transition"
                  >
                    {inWatchlist ? '✓ In List' : '+ My List'}
                  </button>
                  <button
                    onClick={() => rate(liked ? 'remove' : 'like')}
                    className={`p-3 rounded ${liked ? 'text-green-400' : 'bg-white/20'} hover:bg-white/30`}
                    title="I like this"
                  >
                    👍
                  </button>
                  <button
                    onClick={() => rate(disliked ? 'remove' : 'dislike')}
                    className={`p-3 rounded ${disliked ? 'text-red-400' : 'bg-white/20'} hover:bg-white/30`}
                    title="Not for me"
                  >
                    👎
                  </button>
                </>
              )}
            </div>
          </div>
        </motion.div>

        {/* Episodes for series */}
        {movie.type === 'series' && movie.episodes?.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-12"
          >
            <h2 className="text-xl font-bold mb-4">Episodes</h2>
            <div className="space-y-2">
              {movie.episodes.map((ep, i) => (
                <Link
                  key={i}
                  to={`/watch/${movie._id}/${ep.season}/${ep.episode}`}
                  className="flex items-center gap-4 p-4 glass-card rounded-lg hover:bg-white/5 transition"
                >
                  <span className="text-2xl font-bold text-gray-500 w-12">{ep.episode}</span>
                  <ImageWithFallback
                    src={movie.thumbnail || movie.poster}
                    alt=""
                    className="img-episode w-32 aspect-video object-cover rounded"
                    loading="lazy"
                  />
                  <div>
                    <h3 className="font-semibold">{ep.title || `Episode ${ep.episode}`}</h3>
                    <p className="text-sm text-gray-400">{ep.duration}m</p>
                  </div>
                  <svg className="w-8 h-8 text-netflix-red ml-auto" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Trailer Modal */}
      {showTrailer && movie.trailerUrl && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={() => setShowTrailer(false)}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowTrailer(false)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300"
            >
              ✕ Close
            </button>
            <div className="aspect-video bg-black rounded overflow-hidden">
              <iframe
                src={movie.trailerUrl.includes('embed') ? movie.trailerUrl : `https://www.youtube.com/embed/${movie.trailerUrl.split('v=')[1]?.split('&')[0] || ''}`}
                className="w-full h-full"
                allowFullScreen
                title="Trailer"
              />
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default MovieDetails;
