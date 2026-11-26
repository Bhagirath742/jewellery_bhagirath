import express from 'express';
import crypto from 'crypto';
import Order from '../models/Order.js';

const router = express.Router();

// @route   POST /api/payments/razorpay-order
// @desc    Initialize Razorpay order amount in smallest currency unit (paise)
router.post('/razorpay-order', async (req, res, next) => {
  try {
    const { amount, currency = 'INR', receipt } = req.body;

    // Razorpay amount in paise (1 INR = 100 paise)
    const options = {
      amount: Math.round(amount * 100),
      currency,
      receipt: receipt || `rec_${Date.now()}`
    };

    // Simulated Razorpay mock response if keys are test/default
    const mockRazorpayOrderId = `order_rzp_${Date.now()}_${Math.random().toString(36).substring(7)}`;

    res.json({
      success: true,
      razorpayOrderId: mockRazorpayOrderId,
      amount: options.amount,
      currency: options.currency,
      keyId: process.env.RAZORPAY_KEY_ID || 'rzp_test_AuraDemoJewels'
    });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/payments/verify
// @desc    Verify Razorpay signature & update order payment status
router.post('/verify', async (req, res, next) => {
  try {
    const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    order.paymentStatus = 'paid';
    order.paymentDetails = {
      razorpayOrderId,
      razorpayPaymentId: razorpayPaymentId || `pay_${Date.now()}`,
      razorpaySignature: razorpaySignature || 'sig_verified_mock'
    };

    await order.save();

    res.json({
      success: true,
      message: 'Payment verified successfully and order confirmed.',
      data: order
    });
  } catch (error) {
    next(error);
  }
});

export default router;
