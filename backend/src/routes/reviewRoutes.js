import express from 'express';
import {
  getProductReviews, createReview, moderateReview, getPendingReviews, getAllReviews,
} from '../controllers/reviewController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/product/:productId', getProductReviews);
router.post('/', protect, createReview);
router.get('/', protect, adminOnly, getAllReviews);
router.get('/pending', protect, adminOnly, getPendingReviews);
router.put('/:id/moderate', protect, adminOnly, moderateReview);

export default router;
