/**
 * Admin Controller - Dashboard, manage movies, users
 */
import User from '../models/User.js';
import Movie from '../models/Movie.js';
import Profile from '../models/Profile.js';
import Subscription from '../models/Subscription.js';
import { uploadToCloudinary } from '../middleware/uploadMiddleware.js';
import fs from 'fs';

// @desc    Dashboard analytics
export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalMovies = await Movie.countDocuments();
    const activeSubscriptions = await Subscription.countDocuments({ status: 'active' });
    const totalProfiles = await Profile.countDocuments();

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalMovies,
        activeSubscriptions,
        totalProfiles
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add movie
export const addMovie = async (req, res) => {
  try {
    const movieData = { ...req.body };

    if (req.files?.poster) {
      const url = await uploadToCloudinary(req.files.poster[0].path, 'ott-posters');
      movieData.poster = url || `/uploads/${req.files.poster[0].filename}`;
    }
    if (req.files?.thumbnail) {
      const url = await uploadToCloudinary(req.files.thumbnail[0].path, 'ott-thumbnails');
      movieData.thumbnail = url || `/uploads/${req.files.thumbnail[0].filename}`;
    }
    if (req.files?.banner) {
      const url = await uploadToCloudinary(req.files.banner[0].path, 'ott-banners');
      movieData.banner = url || `/uploads/${req.files.banner[0].filename}`;
    }

    if (typeof movieData.genre === 'string') movieData.genre = movieData.genre.split(',').map(g => g.trim());
    if (typeof movieData.cast === 'string') movieData.cast = movieData.cast.split(',').map(c => c.trim());
    if (movieData.episodes && typeof movieData.episodes === 'string') {
      try {
        movieData.episodes = JSON.parse(movieData.episodes);
      } catch (e) {
        movieData.episodes = [];
      }
    }
    movieData.isTrending = movieData.isTrending === 'true' || movieData.isTrending === true;
    movieData.isNewRelease = movieData.isNewRelease === 'true' || movieData.isNewRelease === true;
    movieData.adultContent = movieData.adultContent === 'true' || movieData.adultContent === true;

    const movie = await Movie.create(movieData);
    res.status(201).json({ success: true, movie });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update movie
export const updateMovie = async (req, res) => {
  try {
    const movieData = { ...req.body };

    if (req.files?.poster) {
      const url = await uploadToCloudinary(req.files.poster[0].path, 'ott-posters');
      movieData.poster = url || `/uploads/${req.files.poster[0].filename}`;
    }
    if (req.files?.thumbnail) {
      const url = await uploadToCloudinary(req.files.thumbnail[0].path, 'ott-thumbnails');
      movieData.thumbnail = url || `/uploads/${req.files.thumbnail[0].filename}`;
    }
    if (req.files?.banner) {
      const url = await uploadToCloudinary(req.files.banner[0].path, 'ott-banners');
      movieData.banner = url || `/uploads/${req.files.banner[0].filename}`;
    }

    if (typeof movieData.genre === 'string') movieData.genre = movieData.genre.split(',').map(g => g.trim());
    if (typeof movieData.cast === 'string') movieData.cast = movieData.cast.split(',').map(c => c.trim());

    const movie = await Movie.findByIdAndUpdate(req.params.id, movieData, { new: true });
    if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });
    res.json({ success: true, movie });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete movie
export const deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });
    res.json({ success: true, message: 'Movie deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all users
export const getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).select('-password').sort({ createdAt: -1 });
    res.json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Block/Unblock user
export const toggleBlockUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isBlocked: req.body.block },
      { new: true }
    ).select('-password');

    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    if (user.role === 'admin') return res.status(403).json({ success: false, message: 'Cannot block admin' });

    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
