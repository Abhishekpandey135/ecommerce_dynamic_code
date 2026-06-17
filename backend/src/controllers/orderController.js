import Order from '../models/Order.js';
import Payment from '../models/Payment.js';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import Coupon from '../models/Coupon.js';
import { generateOrderNumber } from '../utils/helpers.js';
import { sendOrderConfirmationEmail } from '../utils/email.js';
import Razorpay from 'razorpay';
import Stripe from 'stripe';

const razorpay = process.env.RAZORPAY_KEY_ID
  ? new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET })
  : null;
const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

export const createOrder = async (req, res) => {
  try {
    const { shippingAddress, paymentMethod, couponCode, sessionId } = req.body;

    let cart;
    if (req.user?._id) {
      cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    }
    if ((!cart || !cart.items?.length) && sessionId) {
      const sessionCart = await Cart.findOne({ sessionId }).populate('items.product');
      if (sessionCart?.items?.length) {
        if (cart && req.user?._id) {
          cart.items.push(...sessionCart.items);
          sessionCart.items = [];
          await sessionCart.save();
          await cart.save();
          cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
        } else {
          cart = sessionCart;
        }
      }
    }
    if (!cart?.items?.length) {
      return res.status(400).json({ success: false, message: 'Cart is empty' });
    }

    let subtotal = 0;
    const orderItems = [];

    for (const item of cart.items) {
      const product = item.product;
      if (!product || product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product?.title || 'product'}`,
        });
      }
      subtotal += item.price * item.quantity;
      orderItems.push({
        product: product._id,
        title: product.title,
        image: product.images?.[0]?.url,
        price: item.price,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
        sku: product.sku,
      });
    }

    let discount = 0;
    let coupon = null;
    if (couponCode) {
      coupon = await Coupon.findOne({ code: couponCode.toUpperCase(), isActive: true });
      if (coupon) {
        if (coupon.type === 'percentage') {
          discount = (subtotal * coupon.value) / 100;
          if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
        } else {
          discount = coupon.value;
        }
      }
    }

    const shippingCost = subtotal >= 2999 ? 0 : 99;
    const total = subtotal - discount + shippingCost;

    const order = await Order.create({
      orderNumber: generateOrderNumber(),
      user: req.user._id,
      items: orderItems,
      shippingAddress,
      subtotal,
      discount,
      shippingCost,
      total,
      coupon: coupon?._id,
      couponCode: coupon?.code,
      paymentMethod,
      status: paymentMethod === 'cod' ? 'pending' : 'pending',
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'pending',
    });

    if (paymentMethod === 'razorpay' && razorpay) {
      const razorpayOrder = await razorpay.orders.create({
        amount: Math.round(total * 100),
        currency: 'INR',
        receipt: order.orderNumber,
      });
      const payment = await Payment.create({
        order: order._id,
        user: req.user._id,
        amount: total,
        method: 'razorpay',
        razorpayOrderId: razorpayOrder.id,
      });
      order.payment = payment._id;
      await order.save();
      return res.json({ success: true, order, razorpayOrder });
    }

    if (paymentMethod === 'stripe' && stripe) {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(total * 100),
        currency: 'inr',
        metadata: { orderId: order._id.toString() },
      });
      const payment = await Payment.create({
        order: order._id,
        user: req.user._id,
        amount: total,
        method: 'stripe',
        stripePaymentIntentId: paymentIntent.id,
      });
      order.payment = payment._id;
      await order.save();
      return res.json({ success: true, order, clientSecret: paymentIntent.client_secret });
    }

    if (paymentMethod === 'cod') {
      for (const item of cart.items) {
        await Product.findByIdAndUpdate(item.product._id, {
          $inc: { stock: -item.quantity, soldCount: item.quantity },
        });
      }
      cart.items = [];
      await cart.save();
      await sendOrderConfirmationEmail(req.user.email, order, req.user.firstName);
    }

    res.status(201).json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const verifyRazorpayPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;
    const crypto = await import('crypto');
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto.default
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Invalid payment signature' });
    }

    const order = await Order.findById(orderId).populate('user');
    order.paymentStatus = 'paid';
    order.status = 'processing';
    await order.save();

    await Payment.findOneAndUpdate(
      { order: orderId },
      { status: 'completed', razorpayPaymentId: razorpay_payment_id, razorpaySignature: razorpay_signature }
    );

    const cart = await Cart.findOne({ user: order.user._id });
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity, soldCount: item.quantity },
      });
    }
    if (cart) { cart.items = []; await cart.save(); }

    await sendOrderConfirmationEmail(order.user.email, order, order.user.firstName);
    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .populate('items.product', 'title images slug');
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).populate('items.product');
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAdminOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'firstName lastName email phone')
      .populate('items.product', 'title images slug');
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const trackOrder = async (req, res) => {
  try {
    const { orderNumber, email } = req.query;
    const User = (await import('../models/User.js')).default;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ success: false, message: 'Order not found' });

    const order = await Order.findOne({ orderNumber, user: user._id });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    order.status = req.body.status;
    order.statusHistory.push({
      status: req.body.status,
      note: req.body.note,
      updatedBy: req.user._id,
    });
    if (req.body.trackingNumber) order.trackingNumber = req.body.trackingNumber;
    if (req.body.trackingUrl) order.trackingUrl = req.body.trackingUrl;
    if (req.body.status === 'delivered') order.deliveredAt = new Date();

    await order.save();
    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;

    const [orders, total] = await Promise.all([
      Order.find(filter)
        .populate('user', 'firstName lastName email')
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      Order.countDocuments(filter),
    ]);

    res.json({ success: true, orders, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
