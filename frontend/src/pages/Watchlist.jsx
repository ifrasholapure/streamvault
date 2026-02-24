/**
 * Watchlist - User's saved movies
 */
import { useState, useEffect } from 'react';
import { useProfile } from '../context/ProfileContext';
import { profilesAPI } from '../services/api';
import MovieCard from '../components/MovieCard';
import { Spinner } from '../components/Loader';

const Watchlist = () => {
  const { selectedProfile } = useProfile();
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (selectedProfile) {
      profilesAPI.getWatchlist(selectedProfile._id)
        .then((res) => setWatchlist(res.data.watchlist || []))
        .catch(() => setWatchlist([]))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [selectedProfile]);

  if (loading) return <div className="min-h-screen pt-24 flex justify-center"><Spinner /></div>;

  return (
    <div className="min-h-screen pt-24 px-4 md:px-8 pb-20">
      <h1 className="text-3xl font-bold mb-8">My List</h1>
      {watchlist.length === 0 ? (
        <p className="text-gray-400">Your watchlist is empty. Add movies from the browse page!</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {watchlist.map((movie) => (
            <MovieCard key={movie._id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;
