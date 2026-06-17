import express from 'express';
import {
  getProducts, getProductBySlug, getProductById, createProduct, updateProduct,
  deleteProduct, getFeaturedProducts, bulkUploadProducts,
} from '../controllers/productController.js';
import { protect, optionalAuth, adminOnly } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/manage/:id', protect, adminOnly, getProductById);
router.get('/:slug', optionalAuth, getProductBySlug);
router.post('/', protect, adminOnly, upload.array('images', 10), createProduct);
router.put('/:id', protect, adminOnly, upload.array('images', 10), updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);
router.post('/bulk-upload', protect, adminOnly, upload.single('file'), bulkUploadProducts);

export default router;
