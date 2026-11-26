import express from 'express';
import CustomRequest from '../models/CustomRequest.js';

const router = express.Router();

const generateRequestId = () => {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `BESPOKE-${new Date().getFullYear()}-${rand}`;
};

// @route   POST /api/custom-requests
// @desc    Submit a bespoke custom jewellery design request
router.post('/', async (req, res, next) => {
  try {
    const {
      name, email, phone, gender, productType, budgetRange,
      metalPreference, stonePreference, hasReferencePhoto,
      referenceImages, referenceLink, description
    } = req.body;

    const requestId = generateRequestId();

    const request = new CustomRequest({
      requestId,
      user: req.user ? req.user._id : null,
      name,
      email,
      phone,
      gender,
      productType,
      budgetRange,
      metalPreference,
      stonePreference,
      hasReferencePhoto,
      referenceImages: referenceImages || [],
      referenceLink: referenceLink || '',
      description,
      status: 'New'
    });

    await request.save();

    console.log(`[Bespoke Request] Created ${requestId} for ${name} (${phone})`);

    res.status(201).json({
      success: true,
      message: 'Your bespoke design request has been received by our atelier.',
      data: request
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/custom-requests/track/:requestId
router.get('/track/:requestId', async (req, res, next) => {
  try {
    const request = await CustomRequest.findOne({ requestId: req.params.requestId });
    if (!request) {
      return res.status(404).json({ success: false, message: 'Custom design request not found' });
    }
    res.json({ success: true, data: request });
  } catch (error) {
    next(error);
  }
});

export default router;
