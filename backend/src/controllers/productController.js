import Product from '../models/Product.js';
import Category from '../models/Category.js';
import { slugify } from '../utils/helpers.js';
import { uploadImage, deleteImage } from '../middleware/upload.js';

export const getProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.all !== 'true') filter.isActive = true;
    if (req.query.category) filter.category = req.query.category;
    if (req.query.collection) filter.collection = req.query.collection;
    if (req.query.subcategory) filter.subcategory = req.query.subcategory;
    if (req.query.color) filter['colors.name'] = req.query.color;
    if (req.query.size) filter.sizes = req.query.size;
    if (req.query.featured === 'true') filter.isFeatured = true;
    if (req.query.bestseller === 'true') filter.isBestSeller = true;
    if (req.query.new === 'true') filter.isNewArrival = true;
    if (req.query.trending === 'true') filter.isTrending = true;
    if (req.query.availability === 'in-stock') filter.stock = { $gt: 0 };
    if (req.query.availability === 'out-of-stock') filter.stock = 0;
    if (req.query.minPrice || req.query.maxPrice) {
      filter.price = {};
      if (req.query.minPrice) filter.price.$gte = parseFloat(req.query.minPrice);
      if (req.query.maxPrice) filter.price.$lte = parseFloat(req.query.maxPrice);
    }
    if (req.query.search) {
      filter.$text = { $search: req.query.search };
    }

    let sort = { createdAt: -1 };
    switch (req.query.sort) {
      case 'popular': sort = { soldCount: -1 }; break;
      case 'price-asc': sort = { price: 1 }; break;
      case 'price-desc': sort = { price: -1 }; break;
      case 'rating': sort = { rating: -1 }; break;
      default: sort = { createdAt: -1 };
    }

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('category', 'name slug')
        .populate('collection', 'name slug')
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(filter),
    ]);

    res.json({
      success: true,
      products,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getProductBySlug = async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug, isActive: true })
      .populate('category', 'name slug')
      .populate('collection', 'name slug');

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (req.user) {
      const User = (await import('../models/User.js')).default;
      await User.findByIdAndUpdate(req.user._id, {
        $pull: { recentlyViewed: product._id },
      });
      await User.findByIdAndUpdate(req.user._id, {
        $push: { recentlyViewed: { $each: [product._id], $position: 0, $slice: 10 } },
      });
    }

    const related = await Product.find({
      category: product.category,
      _id: { $ne: product._id },
      isActive: true,
    }).limit(4).lean();

    res.json({ success: true, product, related });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('category', 'name slug subcategories')
      .populate('collection', 'name slug');
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const parseProductData = (body) => {
  const data = { ...body };
  if (typeof data.sizes === 'string') {
    data.sizes = data.sizes.split(',').map((s) => s.trim()).filter(Boolean);
  }
  if (typeof data.tags === 'string') {
    data.tags = data.tags.split(',').map((s) => s.trim()).filter(Boolean);
  }
  if (typeof data.imageUrls === 'string') {
    const urls = data.imageUrls.split('\n').map((u) => u.trim()).filter(Boolean);
    if (urls.length) {
      data.images = urls.map((url) => ({ url, alt: data.title || 'Product' }));
    }
    delete data.imageUrls;
  }
  if (!data.collection) delete data.collection;
  if (!data.subcategory) delete data.subcategory;
  if (data.compareAtPrice === '' || data.compareAtPrice === null) delete data.compareAtPrice;
  if (data.discount === '' || data.discount === null) delete data.discount;
  if (data.price) data.price = Number(data.price);
  if (data.compareAtPrice) data.compareAtPrice = Number(data.compareAtPrice);
  if (data.stock) data.stock = Number(data.stock);
  if (data.discount) data.discount = Number(data.discount);
  ['isFeatured', 'isBestSeller', 'isNewArrival', 'isTrending', 'isActive'].forEach((key) => {
    if (data[key] !== undefined) data[key] = data[key] === true || data[key] === 'true';
  });
  return data;
};

const buildImagesFromFiles = async (files, alt) => {
  if (!files?.length) return [];
  return Promise.all(
    files.map(async (file) => {
      const result = await uploadImage(file, 'products');
      return { url: result.url, publicId: result.publicId, alt };
    })
  );
};

export const createProduct = async (req, res) => {
  try {
    const data = parseProductData(req.body);
    data.slug = slugify(data.title);

    const urlImages = data.images || [];
    const uploadedImages = await buildImagesFromFiles(req.files, data.title);
    const images = [...urlImages, ...uploadedImages];
    if (images.length) data.images = images;

    const product = await Product.create(data);
    res.status(201).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    const data = parseProductData(req.body);
    if (data.title) data.slug = slugify(data.title);

    const urlImages = data.images;
    const uploadedImages = await buildImagesFromFiles(req.files, data.title || product.title);
    if (urlImages || uploadedImages.length) {
      data.images = [...(urlImages || product.images || []), ...uploadedImages];
    }

    Object.assign(product, data);
    await product.save();

    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    for (const img of product.images || []) {
      await deleteImage(img);
    }
    await product.deleteOne();
    res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getFeaturedProducts = async (req, res) => {
  try {
    const [featured, bestSellers, newArrivals, trending] = await Promise.all([
      Product.find({ isFeatured: true, isActive: true }).limit(8).lean(),
      Product.find({ isBestSeller: true, isActive: true }).limit(8).lean(),
      Product.find({ isNewArrival: true, isActive: true }).limit(8).lean(),
      Product.find({ isTrending: true, isActive: true }).limit(8).lean(),
    ]);
    res.json({ success: true, featured, bestSellers, newArrivals, trending });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const bulkUploadProducts = async (req, res) => {
  try {
    const XLSX = await import('xlsx');
    const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet);

    const created = [];
    for (const row of rows) {
      const category = await Category.findOne({ name: row.category });
      if (!category) continue;

      const product = await Product.create({
        title: row.title,
        slug: slugify(row.title),
        shortDescription: row.shortDescription || row.title,
        description: row.description,
        price: row.price,
        compareAtPrice: row.compareAtPrice,
        category: category._id,
        subcategory: row.subcategory,
        stock: row.stock || 0,
        sizes: row.sizes ? row.sizes.split(',').map(s => s.trim()) : [],
        colors: row.colors ? row.colors.split(',').map(c => ({ name: c.trim() })) : [],
        sku: row.sku,
      });
      created.push(product);
    }

    res.json({ success: true, count: created.length, products: created });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
