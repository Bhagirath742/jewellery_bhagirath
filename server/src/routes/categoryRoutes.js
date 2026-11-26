import express from 'express';
import Category from '../models/Category.js';

const router = express.Router();

// @route   GET /api/categories/mega-menu
// @desc    Get organized hierarchical mega menu categories (admin-managed)
router.get('/mega-menu', async (req, res, next) => {
  try {
    const categories = await Category.find({ isActive: true })
      .sort({ displayOrder: 1, name: 1 })
      .lean();

    // Grouping by menu group
    const megaMenu = {
      men: categories.filter(c => c.megaMenu?.menuGroup === 'men' || c.gender === 'men'),
      women: categories.filter(c => c.megaMenu?.menuGroup === 'women' || c.gender === 'women'),
      kids: categories.filter(c => c.megaMenu?.menuGroup === 'kids' || c.gender === 'kids'),
      featured: categories.filter(c => c.megaMenu?.isFeatured)
    };

    res.json({
      success: true,
      data: categories,
      megaMenu
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/categories
router.get('/', async (req, res, next) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({ displayOrder: 1 });
    res.json({ success: true, data: categories });
  } catch (error) {
    next(error);
  }
});

export default router;
