import Review from '../models/Review.js';
import Product from '../models/Product.js';

export const getProductReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.productId, isApproved: true })
      .populate('user', 'firstName lastName avatar')
      .sort({ createdAt: -1 });
    res.json({ success: true, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createReview = async (req, res) => {
  try {
    const { productId, rating, title, comment } = req.body;
    const existing = await Review.findOne({ product: productId, user: req.user._id });
    if (existing) {
      return res.status(400).json({ success: false, message: 'You already reviewed this product' });
    }

    const review = await Review.create({
      product: productId,
      user: req.user._id,
      rating,
      title,
      comment,
    });

    const reviews = await Review.find({ product: productId, isApproved: true });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    await Product.findByIdAndUpdate(productId, {
      rating: avgRating,
      reviewCount: reviews.length,
    });

    res.status(201).json({ success: true, review });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const moderateReview = async (req, res) => {
  try {
    const { action } = req.body;
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ success: false, message: 'Review not found' });

    review.isApproved = action === 'approve';
    review.isRejected = action === 'reject';
    review.moderatedBy = req.user._id;
    review.moderatedAt = new Date();
    await review.save();

    if (action === 'approve') {
      const reviews = await Review.find({ product: review.product, isApproved: true });
      const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
      await Product.findByIdAndUpdate(review.product, { rating: avgRating, reviewCount: reviews.length });
    }

    res.json({ success: true, review });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllReviews = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status === 'pending') {
      filter.isApproved = false;
      filter.isRejected = false;
    } else if (req.query.status === 'approved') {
      filter.isApproved = true;
    } else if (req.query.status === 'rejected') {
      filter.isRejected = true;
    }

    const reviews = await Review.find(filter)
      .populate('user', 'firstName lastName email')
      .populate('product', 'title slug images')
      .sort({ createdAt: -1 });
    res.json({ success: true, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getPendingReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ isApproved: false, isRejected: false })
      .populate('user', 'firstName email')
      .populate('product', 'title')
      .sort({ createdAt: -1 });
    res.json({ success: true, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
