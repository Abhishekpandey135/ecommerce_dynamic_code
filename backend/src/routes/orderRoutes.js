import express from 'express';
import {
  createOrder, verifyRazorpayPayment, getMyOrders, getOrderById,
  trackOrder, updateOrderStatus, getAllOrders, getAdminOrderById,
} from '../controllers/orderController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, createOrder);
router.post('/verify-razorpay', protect, verifyRazorpayPayment);
router.get('/my-orders', protect, getMyOrders);
router.get('/track', trackOrder);
router.get('/', protect, adminOnly, getAllOrders);
router.get('/admin/:id', protect, adminOnly, getAdminOrderById);
router.get('/:id', protect, getOrderById);
router.put('/:id/status', protect, adminOnly, updateOrderStatus);

export default router;
