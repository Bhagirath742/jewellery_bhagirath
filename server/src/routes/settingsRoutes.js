import express from 'express';
import SiteSettings from '../models/SiteSettings.js';

const router = express.Router();

// @route   GET /api/settings
// @desc    Get public site settings, currency exchange rates, announcements, and warranty policy
router.get('/', async (req, res, next) => {
  try {
    let settings = await SiteSettings.findOne().lean();
    if (!settings) {
      settings = await SiteSettings.create({});
    }
    res.json({ success: true, data: settings });
  } catch (error) {
    next(error);
  }
});

export default router;
