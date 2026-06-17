import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import Coupon from '../models/Coupon.js';

const getOrCreateCart = async (userId, sessionId) => {
  let cart = userId
    ? await Cart.findOne({ user: userId }).populate('items.product')
    : await Cart.findOne({ sessionId }).populate('items.product');

  if (!cart) {
    cart = await Cart.create(userId ? { user: userId, items: [] } : { sessionId, items: [] });
    cart = await Cart.findById(cart._id).populate('items.product');
  }
  return cart;
};

export const getCart = async (req, res) => {
  try {
    const cart = await getOrCreateCart(req.user?._id, req.query.sessionId);
    res.json({ success: true, cart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1, size, color } = req.body;
    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const cart = await getOrCreateCart(req.user?._id, req.body.sessionId);
    const existingIndex = cart.items.findIndex(
      (item) =>
        item.product._id.toString() === productId &&
        item.size === size &&
        item.color === color
    );

    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += quantity;
    } else {
      cart.items.push({
        product: productId,
        quantity,
        size,
        color,
        price: product.price,
      });
    }

    cart.lastActivity = new Date();
    await cart.save();
    const updated = await Cart.findById(cart._id).populate('items.product');

    res.json({ success: true, cart: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateCartItem = async (req, res) => {
  try {
    const cart = await getOrCreateCart(req.user?._id, req.body.sessionId);
    const item = cart.items.id(req.params.itemId);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });

    if (req.body.quantity <= 0) {
      item.deleteOne();
    } else {
      item.quantity = req.body.quantity;
    }

    cart.lastActivity = new Date();
    await cart.save();
    const updated = await Cart.findById(cart._id).populate('items.product');
    res.json({ success: true, cart: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const removeFromCart = async (req, res) => {
  try {
    const cart = await getOrCreateCart(req.user?._id, req.query.sessionId);
    cart.items = cart.items.filter((item) => item._id.toString() !== req.params.itemId);
    await cart.save();
    const updated = await Cart.findById(cart._id).populate('items.product');
    res.json({ success: true, cart: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const applyCoupon = async (req, res) => {
  try {
    const { code } = req.body;
    const coupon = await Coupon.findOne({
      code: code.toUpperCase(),
      isActive: true,
      $or: [{ validUntil: { $gte: new Date() } }, { validUntil: null }],
    });

    if (!coupon) return res.status(400).json({ success: false, message: 'Invalid coupon' });

    const cart = await getOrCreateCart(req.user._id, null);
    cart.coupon = coupon._id;
    await cart.save();

    res.json({ success: true, coupon, cart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const clearCart = async (req, res) => {
  try {
    const cart = await getOrCreateCart(req.user?._id, req.query.sessionId);
    cart.items = [];
    cart.coupon = undefined;
    await cart.save();
    res.json({ success: true, cart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
