import Category from '../models/Category.js';
import Collection from '../models/Collection.js';
import { slugify } from '../utils/helpers.js';
import { uploadToCloudinary } from '../middleware/upload.js';

export const getCategories = async (req, res) => {
  try {
    const filter = req.query.all === 'true' ? {} : { isActive: true };
    const categories = await Category.find(filter).sort('order');
    res.json({ success: true, categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createCategory = async (req, res) => {
  try {
    const data = { ...req.body };
    if (typeof data.subcategories === 'string') {
      data.subcategories = JSON.parse(data.subcategories);
    }
    if (Array.isArray(data.subcategories)) {
      data.subcategories = data.subcategories.map((s) =>
        typeof s === 'string' ? { name: s, slug: slugify(s) } : { ...s, slug: slugify(s.name || s) }
      );
    }
    data.slug = slugify(data.name);
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, 'categories');
      data.image = { url: result.secure_url, publicId: result.public_id };
    }
    const category = await Category.create(data);
    res.status(201).json({ success: true, category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const data = { ...req.body };
    if (data.name) data.slug = slugify(data.name);
    if (typeof data.subcategories === 'string') {
      data.subcategories = JSON.parse(data.subcategories);
    }
    if (Array.isArray(data.subcategories)) {
      data.subcategories = data.subcategories.map((s) =>
        typeof s === 'string' ? { name: s, slug: slugify(s) } : { ...s, slug: slugify(s.name || s) }
      );
    }
    const category = await Category.findByIdAndUpdate(req.params.id, data, { new: true });
    res.json({ success: true, category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Category deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllCollections = async (req, res) => {
  try {
    const filter = req.query.all === 'true' ? {} : { isActive: true };
    const collections = await Collection.find(filter).sort('order');
    res.json({ success: true, collections });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCollections = async (req, res) => {
  try {
    const filter = req.query.featured === 'true' ? { isFeatured: true, isActive: true } : { isActive: true };
    const collections = await Collection.find(filter).sort('order').populate('products', 'title slug price images');
    res.json({ success: true, collections });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCollectionBySlug = async (req, res) => {
  try {
    const collection = await Collection.findOne({ slug: req.params.slug, isActive: true })
      .populate({ path: 'products', match: { isActive: true } });
    if (!collection) return res.status(404).json({ success: false, message: 'Collection not found' });
    res.json({ success: true, collection });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createCollection = async (req, res) => {
  try {
    const data = { ...req.body, slug: slugify(req.body.name) };
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, 'collections');
      data.image = { url: result.secure_url, publicId: result.public_id };
    }
    const collection = await Collection.create(data);
    res.status(201).json({ success: true, collection });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateCollection = async (req, res) => {
  try {
    const collection = await Collection.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, collection });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteCollection = async (req, res) => {
  try {
    await Collection.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Collection deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
