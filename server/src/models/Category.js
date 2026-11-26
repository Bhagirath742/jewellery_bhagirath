import mongoose from 'mongoose';

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  gender: { type: String, enum: ['men', 'women', 'kids', 'unisex', 'all'], default: 'all' },
  parentCategory: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', default: null },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  banner: { type: String, default: '' },
  displayOrder: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  megaMenu: {
    showInMenu: { type: Boolean, default: true },
    menuGroup: { type: String, enum: ['men', 'women', 'kids', 'featured', 'customize'], default: 'featured' },
    isFeatured: { type: Boolean, default: false }
  }
}, { timestamps: true });

CategorySchema.index({ slug: 1, gender: 1 });

export default mongoose.model('Category', CategorySchema);
