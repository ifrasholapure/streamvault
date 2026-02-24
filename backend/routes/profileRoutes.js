/**
 * Profile Routes - /api/profiles
 */
import express from 'express';
import {
  getProfiles,
  createProfile,
  updateProfile,
  deleteProfile,
  toggleWatchlist,
  rateMovie,
  getWatchlist
} from '../controllers/profileController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getProfiles);
router.post('/', createProfile);
router.put('/:id', updateProfile);
router.delete('/:id', deleteProfile);
router.get('/:profileId/watchlist', getWatchlist);
router.post('/:profileId/watchlist/:movieId', toggleWatchlist);
router.post('/:profileId/rate/:movieId', rateMovie);

export default router;
