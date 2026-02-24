/**
 * Movie Controller - CRUD, search, categories
 */
import Movie from '../models/Movie.js';
import WatchHistory from '../models/WatchHistory.js';
import Profile from '../models/Profile.js';
import User from '../models/User.js';

const planLevel = { free: 0, basic: 1, standard: 2, premium: 3 };

const hasAccess = (userPlan, requiredPlan) => {
  if (requiredPlan === 'free') return true;
  return planLevel[userPlan] >= planLevel[requiredPlan];
};

// @desc    Get all movies (with optional auth for continue watching)
export const getMovies = async (req, res) => {
  try {
    const { genre, year, rating, type, limit = 50 } = req.query;

    let query = {};
    if (genre) query.genre = genre;
    if (year) query.year = parseInt(year);
    if (rating) query.rating = { $gte: parseFloat(rating) };
    if (type) query.type = type;

    const movies = await Movie.find(query).limit(parseInt(limit)).sort({ createdAt: -1 });
    res.json({ success: true, movies });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single movie by ID
export const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ success: false, message: 'Movie not found' });
    }

    // Check subscription for restricted content
    if (req.user) {
      const user = await User.findById(req.user.id);
      const userPlan = user.subscriptionPlan || 'free';
      if (!hasAccess(userPlan, movie.minSubscriptionPlan)) {
        movie.videoUrl = null;
        if (movie.episodes) movie.episodes = movie.episodes.map(e => ({ ...e.toObject(), videoUrl: null }));
      }
    } else if (movie.minSubscriptionPlan !== 'free') {
      movie.videoUrl = null;
      if (movie.episodes) movie.episodes = movie.episodes.map(e => ({ ...e.toObject(), videoUrl: null }));
    }

    res.json({ success: true, movie });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Search movies
export const searchMovies = async (req, res) => {
  try {
    const { q, genre, year, rating } = req.query;

    let query = {};
    if (genre) query.genre = genre;
    if (year) query.year = parseInt(year);
    if (rating) query.rating = { $gte: parseFloat(rating) };

    if (q && q.trim()) {
      query.$or = [
        { title: { $regex: q.trim(), $options: 'i' } },
        { description: { $regex: q.trim(), $options: 'i' } }
      ];
    }

    const movies = await Movie.find(query).limit(30);
    res.json({ success: true, movies });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get trending movies
export const getTrending = async (req, res) => {
  try {
    const movies = await Movie.find({ isTrending: true }).limit(20);
    res.json({ success: true, movies });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get new releases
export const getNewReleases = async (req, res) => {
  try {
    const movies = await Movie.find({ isNewRelease: true }).limit(20);
    res.json({ success: true, movies });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get movies by genre
export const getByGenre = async (req, res) => {
  try {
    const { genre } = req.params;
    const movies = await Movie.find({ genre }).limit(30);
    res.json({ success: true, movies });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update watch progress (continue watching)
export const updateWatchProgress = async (req, res) => {
  try {
    const { profileId, movieId } = req.params;
    const { currentTime, duration, completed, season, episode } = req.body;

    const progress = await WatchHistory.findOneAndUpdate(
      { profile: profileId, movie: movieId },
      {
        currentTime: currentTime || 0,
        duration: duration || 0,
        completed: completed || false,
        season: season || 1,
        episode: episode || 1,
        lastWatched: new Date()
      },
      { upsert: true, new: true }
    ).populate('movie');

    res.json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get continue watching for profile
export const getContinueWatching = async (req, res) => {
  try {
    const { profileId } = req.params;

    const history = await WatchHistory.find({
      profile: profileId,
      completed: false,
      currentTime: { $gt: 0 }
    })
      .sort({ lastWatched: -1 })
      .limit(20)
      .populate('movie');

    res.json({ success: true, history });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
