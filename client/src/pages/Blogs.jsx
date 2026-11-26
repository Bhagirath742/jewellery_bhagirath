import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Calendar, Clock, User, ArrowRight } from 'lucide-react';

const mockBlogs = [
  {
    id: 1,
    title: 'The Enduring Art of 925 Hallmarked Silver & 18K Micron Plating',
    slug: 'art-of-925-hallmarked-silver',
    excerpt: 'Why master jewelers combine solid sterling silver with thick micron gold to achieve heirloom longevity at accessible luxury standards.',
    category: 'Craftsmanship & Metal',
    date: '22 Nov 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'How to Choose the Perfect Solitaire Cut: Oval, Pear or Cushion?',
    slug: 'how-to-choose-solitaire-cut',
    excerpt: 'A comprehensive gemmologist guide to choosing diamond shapes that balance fire, finger elongation, and light brilliance.',
    category: 'Style & Guides',
    date: '18 Nov 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    title: 'Modern Mangalsutra: Elevating Sacred Traditions with Minimalist Flair',
    slug: 'modern-mangalsutra-minimalist-flair',
    excerpt: 'Exploring the contemporary evolution of sacred black-bead chains for the modern woman who embraces everyday elegance.',
    category: 'Heritage & Culture',
    date: '10 Nov 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80'
  }
];

export const Blogs = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = selectedCategory === 'All' 
    ? mockBlogs 
    : mockBlogs.filter(b => b.category === selectedCategory);

  return (
    <div className="min-h-screen bg-brand-cream py-12 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-luxury text-brand-accent font-semibold">Editorial & Stories</span>
          <h1 className="font-serif text-3xl sm:text-4xl text-brand-dark">The Aura Chronicle</h1>
          <p className="text-xs text-brand-muted max-w-md mx-auto">
            Insights on bespoke metalwork, diamond curation, sacred jewellery heritage, and fine care.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex justify-center space-x-3 text-xs">
          {['All', 'Craftsmanship & Metal', 'Style & Guides', 'Heritage & Culture'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded transition-all ${selectedCategory === cat ? 'bg-brand-primary text-white font-semibold' : 'bg-white text-brand-dark border border-brand-border hover:bg-brand-sand'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filtered.map((blog) => (
            <article key={blog.id} className="bg-white rounded border border-brand-border overflow-hidden hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="aspect-video relative overflow-hidden bg-brand-sand">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 bg-brand-primary text-white text-[9px] font-semibold px-2 py-0.5 rounded uppercase tracking-wider">
                    {blog.category}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-[11px] text-brand-muted">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {blog.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {blog.readTime}</span>
                  </div>
                  <h3 className="font-serif text-lg font-medium text-brand-dark hover:text-brand-accent transition-colors line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-brand-muted line-clamp-3 leading-relaxed">
                    {blog.excerpt}
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <Link to={`/blogs/${blog.slug}`} className="text-xs font-semibold text-brand-accent uppercase tracking-luxury flex items-center gap-1 hover:underline">
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Blogs;
