import express from 'express';
import Ticket from '../models/Ticket.js';

const router = express.Router();

// @route   POST /api/tickets
router.post('/', async (req, res, next) => {
  try {
    const { name, email, phone, orderNumber, subject, issueType, priority, message, attachments } = req.body;
    const ticketId = `TCK-${Math.floor(100000 + Math.random() * 900000)}`;

    const ticket = new Ticket({
      ticketId,
      name,
      email,
      phone,
      orderNumber,
      subject,
      issueType,
      priority,
      message,
      attachments: attachments || []
    });

    await ticket.save();

    res.status(201).json({
      success: true,
      message: 'Support ticket raised successfully.',
      data: ticket
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/tickets/track/:ticketId
router.get('/track/:ticketId', async (req, res, next) => {
  try {
    const ticket = await Ticket.findOne({ ticketId: req.params.ticketId });
    if (!ticket) {
      return res.status(404).json({ success: false, message: 'Ticket not found' });
    }
    res.json({ success: true, data: ticket });
  } catch (error) {
    next(error);
  }
});

export default router;
