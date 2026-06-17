import express from 'express';
import {
  getDashboardStats, getCustomers, getCustomerOrders, toggleCustomerStatus, updateUserRole,
  getCoupons, createCoupon, updateCoupon, deleteCoupon,
  getSettings, updateSettings, getPublicSettings,
  getFAQs, createFAQ, updateFAQ, deleteFAQ, getBlogs,
  createSupportTicket, getMyTickets,
  updateProfile, addAddress, toggleWishlist, getWishlist,
  getNotifications, subscribeNewsletter,
} from '../controllers/adminController.js';
import { protect, adminOnly, staffAndAbove } from '../middleware/auth.js';

const router = express.Router();

router.get('/dashboard', protect, staffAndAbove, getDashboardStats);
router.get('/customers', protect, adminOnly, getCustomers);
router.get('/customers/:id/orders', protect, adminOnly, getCustomerOrders);
router.put('/customers/:id/toggle-status', protect, adminOnly, toggleCustomerStatus);
router.put('/users/:id/role', protect, adminOnly, updateUserRole);

router.get('/coupons', protect, adminOnly, getCoupons);
router.post('/coupons', protect, adminOnly, createCoupon);
router.put('/coupons/:id', protect, adminOnly, updateCoupon);
router.delete('/coupons/:id', protect, adminOnly, deleteCoupon);

router.get('/settings', getPublicSettings);
router.get('/settings/all', protect, adminOnly, getSettings);
router.put('/settings', protect, adminOnly, updateSettings);

router.get('/faqs', getFAQs);
router.post('/faqs', protect, adminOnly, createFAQ);
router.put('/faqs/:id', protect, adminOnly, updateFAQ);
router.delete('/faqs/:id', protect, adminOnly, deleteFAQ);
router.get('/blogs', getBlogs);

router.post('/newsletter', subscribeNewsletter);

router.put('/profile', protect, updateProfile);
router.post('/addresses', protect, addAddress);
router.get('/wishlist', protect, getWishlist);
router.post('/wishlist/:productId', protect, toggleWishlist);
router.get('/notifications', protect, getNotifications);
router.post('/tickets', protect, createSupportTicket);
router.get('/tickets', protect, getMyTickets);

export default router;
