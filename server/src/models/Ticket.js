import mongoose from 'mongoose';

const TicketSchema = new mongoose.Schema({
  ticketId: { type: String, required: true, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  orderNumber: { type: String, default: '' },
  subject: { type: String, required: true },
  issueType: { 
    type: String, 
    enum: ['Size Exchange', 'Warranty & Replating', 'Delivery Tracking', 'Damaged Item', 'Customization Query', 'Other'],
    default: 'Size Exchange'
  },
  priority: { type: String, enum: ['Low', 'Medium', 'High', 'Urgent'], default: 'Medium' },
  message: { type: String, required: true },
  attachments: [{ type: String }],
  status: { type: String, enum: ['Open', 'In Progress', 'Resolved', 'Closed'], default: 'Open' },
  adminReply: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('Ticket', TicketSchema);
