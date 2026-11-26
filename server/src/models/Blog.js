import mongoose from 'mongoose';

const BlogSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  excerpt: { type: String, required: true },
  content: { type: String, required: true },
  coverImage: { type: String, required: true },
  category: { type: String, default: 'Craftsmanship & Guides' },
  author: { type: String, default: 'Aura Master Gemmologist' },
  readTime: { type: String, default: '5 min read' },
  tags: [{ type: String }],
  isPublished: { type: Boolean, default: true },
  metaTitle: { type: String, default: '' },
  metaDescription: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('Blog', BlogSchema);
