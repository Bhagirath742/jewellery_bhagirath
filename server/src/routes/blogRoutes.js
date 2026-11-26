import express from 'express';
import Blog from '../models/Blog.js';

const router = express.Router();

// @route   GET /api/blogs
router.get('/', async (req, res, next) => {
  try {
    const { category } = req.query;
    const query = { isPublished: true };
    if (category) query.category = category;

    const blogs = await Blog.find(query).sort({ createdAt: -1 });
    res.json({ success: true, data: blogs });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/blogs/slug/:slug
router.get('/slug/:slug', async (req, res, next) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug, isPublished: true });
    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog article not found' });
    }

    const related = await Blog.find({ _id: { $ne: blog._id }, isPublished: true }).limit(3);
    res.json({ success: true, data: blog, related });
  } catch (error) {
    next(error);
  }
});

export default router;
