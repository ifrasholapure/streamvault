/**
 * Admin Routes - /api/admin
 */
import express from 'express';
import {
  getDashboardStats,
  addMovie,
  updateMovie,
  deleteMovie,
  getUsers,
  toggleBlockUser
} from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';
import { adminOnly } from '../middleware/adminMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(adminOnly);

router.get('/dashboard', getDashboardStats);
router.get('/users', getUsers);
router.put('/users/:id/block', toggleBlockUser);

router.post('/movies', upload.fields([
  { name: 'poster', maxCount: 1 },
  { name: 'thumbnail', maxCount: 1 },
  { name: 'banner', maxCount: 1 }
]), addMovie);

router.put('/movies/:id', upload.fields([
  { name: 'poster', maxCount: 1 },
  { name: 'thumbnail', maxCount: 1 },
  { name: 'banner', maxCount: 1 }
]), updateMovie);

router.delete('/movies/:id', deleteMovie);

export default router;
