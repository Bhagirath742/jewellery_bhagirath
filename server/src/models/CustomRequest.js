import mongoose from 'mongoose';

const CustomRequestSchema = new mongoose.Schema({
  requestId: { type: String, required: true, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  gender: { type: String, enum: ['women', 'men', 'unisex', 'kids'], default: 'women' },
  productType: { type: String, required: true }, // e.g., Ring, Necklace, Pendant, Mangalsutra, Bracelet
  budgetRange: { type: String, required: true },
  metalPreference: { type: String, default: '925 Sterling Silver' },
  stonePreference: { type: String, default: 'Lab Diamond' },
  hasReferencePhoto: { type: Boolean, default: false },
  referenceImages: [{ type: String }],
  referenceLink: { type: String, default: '' },
  description: { type: String, required: true },
  
  status: {
    type: String,
    enum: ['New', 'Contacted', 'Design approved', 'In making', 'Dispatched', 'Delivered'],
    default: 'New'
  },
  
  assignedStaff: { type: String, default: 'Atelier Senior Designer' },
  internalNotes: { type: String, default: '' },
  cadRenderFiles: [{ type: String }],
  quotedPrice: { type: Number, default: 0 },
  paymentLink: { type: String, default: '' }
}, { timestamps: true });

CustomRequestSchema.index({ requestId: 1, phone: 1, email: 1 });

export default mongoose.model('CustomRequest', CustomRequestSchema);
