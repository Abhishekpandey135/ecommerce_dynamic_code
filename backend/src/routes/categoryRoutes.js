import express from 'express';
import {
  getCategories, getCategoryById, createCategory, updateCategory, deleteCategory,
  getCollections, getAllCollections, getCollectionBySlug, createCollection, updateCollection, deleteCollection,
} from '../controllers/categoryController.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/categories', getCategories);
router.get('/categories/:id', getCategoryById);
router.post('/categories', protect, adminOnly, upload.single('image'), createCategory);
router.put('/categories/:id', protect, adminOnly, updateCategory);
router.delete('/categories/:id', protect, adminOnly, deleteCategory);

router.get('/collections', getCollections);
router.get('/collections/all', getAllCollections);
router.get('/collections/:slug', getCollectionBySlug);
router.post('/collections', protect, adminOnly, upload.single('image'), createCollection);
router.put('/collections/:id', protect, adminOnly, updateCollection);
router.delete('/collections/:id', protect, adminOnly, deleteCollection);

export default router;
