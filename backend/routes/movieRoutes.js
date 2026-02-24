/**
 * Movie Routes - /api/movies
 */
import express from 'express';
import {
  getMovies,
  getMovieById,
  searchMovies,
  getTrending,
  getNewReleases,
  getByGenre,
  updateWatchProgress,
  getContinueWatching
} from '../controllers/movieController.js';
import { protect, optionalAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', optionalAuth, getMovies);
router.get('/trending', getTrending);
router.get('/new-releases', getNewReleases);
router.get('/search', searchMovies);
router.get('/genre/:genre', getByGenre);
router.get('/:id', optionalAuth, getMovieById);

// Protected - watch progress
router.get('/continue-watching/:profileId', protect, getContinueWatching);
router.put('/progress/:profileId/:movieId', protect, updateWatchProgress);

export default router;
