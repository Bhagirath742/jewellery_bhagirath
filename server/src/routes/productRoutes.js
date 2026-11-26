import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

// @route   GET /api/products
// @desc    Get products with dynamic filtering, sorting, pagination, search
router.get('/', async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 12,
      sort = 'featured',
      search,
      category,
      gender,
      metal,
      plating,
      minPrice,
      maxPrice,
      isTopSeller,
      isFeatured,
      isHotPick,
      availability
    } = req.query;

    const query = { isActive: true };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    if (category) {
      query.category = category;
    }

    if (gender && gender !== 'all') {
      query.gender = { $in: [gender, 'unisex'] };
    }

    if (metal) {
      query.metal = metal;
    }

    if (plating) {
      query.availablePlatings = { $in: [plating] };
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (isTopSeller === 'true') query.isTopSeller = true;
    if (isFeatured === 'true') query.isFeatured = true;
    if (isHotPick === 'true') query.isHotPick = true;

    if (availability === 'in_stock') {
      query.stock = { $gt: 0 };
    }

    // Sort options
    let sortOption = { isFeatured: -1, createdAt: -1 };
    switch (sort) {
      case 'price_low_high':
        sortOption = { price: 1 };
        break;
      case 'price_high_low':
        sortOption = { price: -1 };
        break;
      case 'best_selling':
        sortOption = { isTopSeller: -1, ratingAverage: -1 };
        break;
      case 'a_z':
        sortOption = { title: 1 };
        break;
      case 'z_a':
        sortOption = { title: -1 };
        break;
      case 'newest':
        sortOption = { createdAt: -1 };
        break;
      case 'oldest':
        sortOption = { createdAt: 1 };
        break;
      default:
        sortOption = { isFeatured: -1, createdAt: -1 };
    }

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    const [products, totalCount] = await Promise.all([
      Product.find(query)
        .populate('category', 'name slug')
        .sort(sortOption)
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Product.countDocuments(query)
    ]);

    res.json({
      success: true,
      data: products,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total: totalCount,
        totalPages: Math.ceil(totalCount / limitNum)
      }
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/products/search/suggestions
// @desc    Live quick search suggestions
router.get('/search/suggestions', async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q || q.length < 2) {
      return res.json({ success: true, suggestions: [] });
    }

    const suggestions = await Product.find({
      isActive: true,
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { tags: { $in: [new RegExp(q, 'i')] } }
      ]
    })
      .select('title slug price images ratingAverage')
      .limit(6)
      .lean();

    res.json({ success: true, suggestions });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/products/slug/:slug
// @desc    Get single product by slug
router.get('/slug/:slug', async (req, res, next) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug, isActive: true })
      .populate('category', 'name slug');

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Get related products from same category or gender
    const relatedProducts = await Product.find({
      _id: { $ne: product._id },
      category: product.category._id,
      isActive: true
    }).limit(4).lean();

    res.json({
      success: true,
      data: product,
      related: relatedProducts
    });
  } catch (error) {
    next(error);
  }
});

export default router;
