/**
 * Home - OTT-style landing with hero, carousels
 */
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useProfile } from '../context/ProfileContext';
import { moviesAPI } from '../services/api';
import Carousel from '../components/Carousel';
import MovieCard from '../components/MovieCard';
import { Spinner, SkeletonCarousel } from '../components/Loader';
import { IMAGES } from '../constants/images';

const GENRES = ['Action', 'Drama', 'Comedy', 'Thriller', 'Horror', 'Romance'];

const Home = () => {
  const { user } = useAuth();
  const { selectedProfile } = useProfile();
  const [featured, setFeatured] = useState(null);
  const [trending, setTrending] = useState([]);
  const [newReleases, setNewReleases] = useState([]);
  const [continueWatching, setContinueWatching] = useState([]);
  const [byGenre, setByGenre] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const [trendRes, newRes] = await Promise.all([
          moviesAPI.getTrending(),
          moviesAPI.getNewReleases()
        ]);
        setTrending(trendRes.data.movies);
        setNewReleases(newRes.data.movies);
        if (trendRes.data.movies?.length > 0) {
          setFeatured(trendRes.data.movies[0]);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  useEffect(() => {
    if (user && selectedProfile) {
      moviesAPI.getContinueWatching(selectedProfile._id)
        .then((res) => setContinueWatching(res.data.history || []))
        .catch(() => setContinueWatching([]));
    }
  }, [user, selectedProfile]);

  useEffect(() => {
    GENRES.forEach((genre) => {
      moviesAPI.getByGenre(genre)
        .then((res) => setByGenre((prev) => ({ ...prev, [genre]: res.data.movies || [] })))
        .catch(() => setByGenre((prev) => ({ ...prev, [genre]: [] })));
    });
  }, []);

  if (loading) {
    return (
      <div className="pt-20">
        <div
          className="h-[70vh] min-h-[400px] bg-cover bg-center rounded-none"
          style={{ backgroundImage: `url(${IMAGES.heroBanner})` }}
        />
        <SkeletonCarousel />
        <SkeletonCarousel />
      </div>
    );
  }

  return (
    <div className="pt-0">
      {/* Hero Banner */}
      {featured && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative h-[70vh] min-h-[400px] overflow-hidden"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${featured.banner || featured.poster || IMAGES.heroBanner})`,
              backgroundSize: 'cover'
            }}
          />
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-netflix-black to-transparent" />
          <div className="relative z-10 h-full flex flex-col justify-end px-4 md:px-12 pb-16">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold mb-2 max-w-2xl"
            >
              {featured.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-gray-300 text-sm md:text-base mb-4 max-w-xl line-clamp-2"
            >
              {featured.description}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex gap-3"
            >
              <Link
                to={`/watch/${featured._id}`}
                className="px-6 py-2.5 bg-white text-black font-semibold rounded flex items-center gap-2 hover:bg-gray-200 transition"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                Play
              </Link>
              <Link
                to={`/movie/${featured._id}`}
                className="px-6 py-2.5 bg-white/20 backdrop-blur text-white font-semibold rounded flex items-center gap-2 hover:bg-white/30 transition"
              >
                More Info
              </Link>
            </motion.div>
          </div>
        </motion.section>
      )}

      {/* Fallback hero when no featured movie */}
      {!featured && (
        <section className="relative h-[50vh] min-h-[350px] overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${IMAGES.heroBanner})` }}
          />
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-netflix-black to-transparent" />
          <div className="relative z-10 h-full flex flex-col justify-end px-4 md:px-12 pb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">Welcome to StreamVault</h1>
            <p className="text-gray-300 text-lg mb-4">Thousands of movies and series. Start watching now.</p>
          </div>
        </section>
      )}

      <div className="relative -mt-20 z-20">
        {user && selectedProfile && continueWatching.length > 0 && (
          <Carousel title="Continue Watching">
            {continueWatching.map((item) => (
              <MovieCard
                key={item._id}
                movie={item.movie}
                showProgress
                progress={item.duration ? (item.currentTime / item.duration) * 100 : 0}
              />
            ))}
          </Carousel>
        )}

        <Carousel title="Trending Now">
          {trending.map((m) => (
            <MovieCard key={m._id} movie={m} />
          ))}
        </Carousel>

        <Carousel title="New Releases">
          {newReleases.map((m) => (
            <MovieCard key={m._id} movie={m} />
          ))}
        </Carousel>

        {GENRES.map((genre) => (
          byGenre[genre]?.length > 0 && (
            <Carousel key={genre} title={genre}>
              {byGenre[genre].map((m) => (
                <MovieCard key={m._id} movie={m} />
              ))}
            </Carousel>
          )
        ))}
      </div>
    </div>
  );
};

export default Home;
