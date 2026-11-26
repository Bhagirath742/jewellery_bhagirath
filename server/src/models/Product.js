import mongoose from 'mongoose';

const VariantSchema = new mongoose.Schema({
  sku: { type: String, required: true },
  metal: { type: String, enum: ['14k Gold', '18k Gold', '925 Sterling Silver', 'Platinum', 'Rose Gold Vermeil'], default: '925 Sterling Silver' },
  plating: { type: String, enum: ['Yellow Gold', 'Rose Gold', 'Rhodium White', 'Oxidized Silver'], default: 'Yellow Gold' },
  ringSize: { type: String, default: '' },
  price: { type: Number, required: true },
  compareAtPrice: { type: Number, default: 0 },
  stock: { type: Number, default: 10 }
});

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  sku: { type: String, required: true, unique: true },
  shortDescription: { type: String, default: '' },
  description: { type: String, required: true },
  gender: { type: String, enum: ['men', 'women', 'kids', 'unisex'], default: 'unisex' },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  subCategory: { type: String, default: '' }, // e.g., Ring, Earring, Necklace, Mangalsutra, Studs, Chain
  
  images: [{
    url: { type: String, required: true },
    public_id: { type: String, default: '' },
    alt: { type: String, default: '' }
  }],
  videoUrl: { type: String, default: '' },

  price: { type: Number, required: true },
  compareAtPrice: { type: Number, default: 0 },
  costPrice: { type: Number, default: 0 },

  metal: { type: String, default: '925 Sterling Silver' },
  availablePlatings: [{ type: String }],
  availableSizes: [{ type: String }],
  variants: [VariantSchema],

  weightGrams: { type: Number, default: 0 },
  stoneDetails: {
    stoneType: { type: String, default: 'Cubic Zirconia / Lab Diamond' },
    carat: { type: String, default: '1.2 ct' },
    clarity: { type: String, default: 'VVS1' },
    color: { type: String, default: 'D-E' }
  },

  stock: { type: Number, default: 20 },
  isLowStockNotice: { type: Boolean, default: false },

  // Luxury / Custom Jewellery features
  isCustomEngravable: { type: Boolean, default: true },
  maxEngravingLength: { type: Number, default: 15 },
  requiresPlatingWarrantyNotice: { type: Boolean, default: true },
  warrantyPeriod: { type: String, default: 'Lifetime Replating Warranty' },
  certification: { type: String, default: 'Hallmarked & Certified Authentic' },

  // Collections & Badges
  isFeatured: { type: Boolean, default: false },
  isTopSeller: { type: Boolean, default: false },
  isHotPick: { type: Boolean, default: false },
  tags: [{ type: String }],

  // Ratings
  ratingAverage: { type: Number, default: 4.8 },
  reviewCount: { type: Number, default: 12 },

  // SEO
  metaTitle: { type: String, default: '' },
  metaDescription: { type: String, default: '' },

  isActive: { type: Boolean, default: true }
}, { timestamps: true });

ProductSchema.index({ slug: 1, title: 'text', description: 'text', tags: 'text' });
ProductSchema.index({ category: 1, gender: 1, price: 1, isTopSeller: 1, isFeatured: 1 });

export default mongoose.model('Product', ProductSchema);
