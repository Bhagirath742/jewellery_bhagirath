import express from 'express';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

const router = express.Router();

// Helper to fetch or create cart
const getCart = async (userId, guestSessionId) => {
  let cart;
  if (userId) {
    cart = await Cart.findOne({ user: userId });
  } else if (guestSessionId) {
    cart = await Cart.findOne({ guestSessionId });
  }
  return cart;
};

// @route   GET /api/cart
router.get('/', async (req, res, next) => {
  try {
    const { guestSessionId } = req.query;
    const userId = req.user ? req.user._id : null;
    let cart = await getCart(userId, guestSessionId);

    if (!cart) {
      return res.json({ success: true, data: { items: [], subtotal: 0, discount: 0, total: 0 } });
    }

    res.json({ success: true, data: cart });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/cart/items
// @desc    Add or update item with variant, engraving & warranty terms
router.post('/items', async (req, res, next) => {
  try {
    const { guestSessionId, productId, quantity = 1, variant, engravingText, warrantyAccepted } = req.body;
    const userId = req.user ? req.user._id : null;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    let cart = await getCart(userId, guestSessionId);
    if (!cart) {
      cart = new Cart({
        user: userId,
        guestSessionId: guestSessionId || `guest_${Date.now()}_${Math.random().toString(36).substring(7)}`,
        items: []
      });
    }

    // Check if matching item exists
    const existingIndex = cart.items.findIndex(item => 
      item.product.toString() === productId &&
      item.variant.plating === (variant?.plating || 'Yellow Gold') &&
      item.variant.size === (variant?.size || '') &&
      item.engravingText === (engravingText || '')
    );

    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += quantity;
    } else {
      cart.items.push({
        product: product._id,
        title: product.title,
        image: product.images[0]?.url || '',
        price: product.price,
        quantity,
        variant: {
          metal: variant?.metal || product.metal,
          plating: variant?.plating || 'Yellow Gold',
          size: variant?.size || ''
        },
        engravingText: engravingText || '',
        warrantyAccepted: Boolean(warrantyAccepted)
      });
    }

    await cart.save();
    res.json({ success: true, data: cart });
  } catch (error) {
    next(error);
  }
});

export default router;
