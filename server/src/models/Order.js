import mongoose from 'mongoose';

const OrderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  title: { type: String, required: true },
  image: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, default: 1 },
  variant: {
    metal: { type: String, default: '925 Sterling Silver' },
    plating: { type: String, default: 'Yellow Gold' },
    size: { type: String, default: '' }
  },
  engravingText: { type: String, default: '' },
  warrantyAccepted: { type: Boolean, default: true }
});

const OrderSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  customerInfo: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true }
  },
  shippingAddress: {
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    addressLine1: { type: String, required: true },
    addressLine2: { type: String, default: '' },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
    country: { type: String, default: 'India' }
  },
  items: [OrderItemSchema],
  
  // Financials & GST
  subtotal: { type: Number, required: true },
  discountAmount: { type: Number, default: 0 },
  appliedCoupon: { type: String, default: '' },
  shippingFee: { type: Number, default: 0 },
  taxAmount: { type: Number, default: 0 }, // 3% GST on Fine Jewellery in India
  totalAmount: { type: Number, required: true },
  currency: { type: String, default: 'INR' },

  paymentMethod: { 
    type: String, 
    enum: ['razorpay', 'cod'], 
    default: 'razorpay' 
  },
  paymentStatus: { 
    type: String, 
    enum: ['pending', 'paid', 'failed', 'refunded'], 
    default: 'pending' 
  },
  paymentDetails: {
    razorpayOrderId: { type: String, default: '' },
    razorpayPaymentId: { type: String, default: '' },
    razorpaySignature: { type: String, default: '' }
  },

  orderStatus: {
    type: String,
    enum: ['pending', 'confirmed', 'in_making', 'shipped', 'delivered', 'cancelled', 'returned'],
    default: 'confirmed'
  },
  
  // Tracking
  tracking: {
    courierName: { type: String, default: 'BlueDart Luxury Express' },
    trackingNumber: { type: String, default: '' },
    trackingUrl: { type: String, default: '' },
    estimatedDelivery: { type: Date }
  },

  orderNotes: { type: String, default: '' },
  invoiceNumber: { type: String, default: '' }
}, { timestamps: true });

OrderSchema.index({ orderNumber: 1, user: 1, 'customerInfo.phone': 1 });

export default mongoose.model('Order', OrderSchema);
