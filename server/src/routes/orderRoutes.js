import express from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Helper to generate bespoke order number
const generateOrderNumber = () => {
  const date = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AUR-${date}-${rand}`;
};

// @route   POST /api/orders
// @desc    Create a new order (Guest or Authenticated)
router.post('/', async (req, res, next) => {
  try {
    const {
      customerInfo,
      shippingAddress,
      items,
      subtotal,
      discountAmount,
      appliedCoupon,
      shippingFee = 0,
      paymentMethod = 'razorpay',
      orderNotes = '',
      currency = 'INR'
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Cannot place order with empty bag' });
    }

    // 3% GST calculation for fine jewellery in India
    const taxableAmount = subtotal - (discountAmount || 0);
    const taxAmount = Math.round(taxableAmount * 0.03);
    const totalAmount = taxableAmount + taxAmount + shippingFee;

    const orderNumber = generateOrderNumber();
    const invoiceNumber = `INV-${orderNumber.substring(4)}`;

    const order = new Order({
      orderNumber,
      invoiceNumber,
      user: req.user ? req.user._id : null,
      customerInfo,
      shippingAddress,
      items,
      subtotal,
      discountAmount,
      appliedCoupon,
      shippingFee,
      taxAmount,
      totalAmount,
      currency,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'pending',
      orderStatus: 'confirmed',
      orderNotes,
      tracking: {
        courierName: 'BlueDart Luxury Express',
        trackingNumber: `BD${Math.floor(100000000 + Math.random() * 900000000)}IN`,
        trackingUrl: 'https://www.bluedart.com',
        estimatedDelivery: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000)
      }
    });

    await order.save();

    // Deduct stock for products
    for (const item of items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity }
      });
    }

    res.status(201).json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/orders/my-orders
// @desc    Get authenticated user's order history
router.get('/my-orders', protect, async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/orders/track/:orderNumber
// @desc    Public order tracking lookup by orderNumber and phone
router.get('/track/:orderNumber', async (req, res, next) => {
  try {
    const { phone } = req.query;
    const query = { orderNumber: req.params.orderNumber };
    if (phone) {
      query['customerInfo.phone'] = phone;
    }

    const order = await Order.findOne(query);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found with provided credentials' });
    }

    res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/orders/:id
router.get('/:id', async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
});

export default router;
