import mongoose from 'mongoose';

const CartItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  title: { type: String, required: true },
  image: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1, default: 1 },
  variant: {
    metal: { type: String, default: '925 Sterling Silver' },
    plating: { type: String, default: 'Yellow Gold' },
    size: { type: String, default: '' }
  },
  engravingText: { type: String, default: '' },
  warrantyAccepted: { type: Boolean, default: true }
});

const CartSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  guestSessionId: { type: String, default: null },
  items: [CartItemSchema],
  appliedCoupon: {
    code: { type: String, default: '' },
    discountPercentage: { type: Number, default: 0 },
    discountAmount: { type: Number, default: 0 }
  },
  orderNote: { type: String, default: '' }
}, { timestamps: true });

CartSchema.index({ user: 1, guestSessionId: 1 });

export default mongoose.model('Cart', CartSchema);
