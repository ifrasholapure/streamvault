/**
 * Payment Routes - /api/payments
 */
import express from 'express';
import { createCheckoutSession, createPortalSession, getSubscriptionStatus } from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Webhook is handled in server.js (needs raw body before express.json)

// Protected routes
router.post('/create-checkout-session', protect, createCheckoutSession);
router.post('/customer-portal', protect, createPortalSession);
router.get('/subscription-status', protect, getSubscriptionStatus);

export default router;
