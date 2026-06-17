import express from 'express';
import {
  getCart, addToCart, updateCartItem, removeFromCart, applyCoupon, clearCart,
} from '../controllers/cartController.js';
import { protect, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', optionalAuth, getCart);
router.post('/add', optionalAuth, addToCart);
router.put('/item/:itemId', optionalAuth, updateCartItem);
router.delete('/item/:itemId', optionalAuth, removeFromCart);
router.post('/coupon', protect, applyCoupon);
router.delete('/clear', optionalAuth, clearCart);

export default router;
