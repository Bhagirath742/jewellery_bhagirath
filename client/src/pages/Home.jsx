import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, ShieldCheck, RefreshCw, Award, ArrowRight, 
  ChevronRight, Heart, Play, Star, Check 
} from 'lucide-react';
import ProductCard from '../components/product/ProductCard';

export const Home = ({ mockProducts = [] }) => {
  const heroProducts = mockProducts.slice(0, 4);
  const menProducts = mockProducts.filter(p => p.gender === 'men').slice(0, 4);
  const womenProducts = mockProducts.filter(p => p.gender === 'women').slice(0, 4);

  return (
    <div className="min-h-screen bg-brand-cream space-y-12 sm:space-y-20 pb-14 sm:pb-20">
      
      {/* 1. HERO BANNER */}
      <section className="relative min-h-[460px] sm:h-[80vh] sm:min-h-[550px] w-full bg-brand-dark overflow-hidden flex items-center py-12 sm:py-0">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1920&q=85" 
            alt="AURA & CO Luxury Heirloom Jewellery"
            className="w-full h-full object-cover object-center opacity-45 transform scale-105 animate-pulse-slow"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 text-white space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-2 bg-brand-accent/20 border border-brand-accent/40 px-3 sm:px-3.5 py-1 rounded-full text-brand-sand text-[10px] sm:text-xs tracking-luxury uppercase backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-brand-accent shrink-0" />
            <span>2026 Bespoke Master Collection</span>
          </div>

          <h1 className="text-3xl sm:text-6xl lg:text-7xl font-serif font-normal leading-tight max-w-2xl tracking-wide">
            Heirloom Perfection. <br />
            <span className="italic font-light text-brand-sand/90">Crafted to Endure.</span>
          </h1>

          <p className="text-xs sm:text-base text-brand-sand/80 font-light max-w-lg leading-relaxed">
            Pure 925 BIS Hallmarked Sterling Silver layered in 18K micron gold. Designed for everyday brilliance with our signature lifetime replating warranty.
          </p>

          <div className="flex flex-wrap gap-3 sm:gap-4 pt-2 sm:pt-4">
            <Link 
              to="/collections/all" 
              className="bg-brand-accent hover:bg-brand-accentHover text-brand-dark px-6 sm:px-8 py-3 sm:py-3.5 text-[11px] sm:text-xs font-semibold tracking-luxury uppercase transition-all shadow-xl rounded-sm flex items-center gap-2"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link 
              to="/customize" 
              className="bg-white/10 hover:bg-white/20 text-white border border-white/40 px-6 sm:px-8 py-3 sm:py-3.5 text-[11px] sm:text-xs font-semibold tracking-luxury uppercase backdrop-blur-md transition-all rounded-sm"
            >
              Custom Bespoke
            </Link>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <span className="text-[11px] uppercase tracking-widest text-brand-accent font-semibold">Artisanal Curation</span>
          <h2 className="text-3xl font-serif font-normal text-brand-dark">Shop by Category</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {[
            { name: 'Solitaire Rings', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80', link: '/collections/women-rings' },
            { name: 'Men Signets & Chains', image: 'https://images.unsplash.com/photo-1611591475850-8b1e4a66a1a4?auto=format&fit=crop&w=600&q=80', link: '/collections/men' },
            { name: 'Modern Mangalsutra', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80', link: '/collections/women-mangalsutra' },
            { name: 'Diamond Tennis Bracelets', image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80', link: '/collections/women-bracelets' }
          ].map((cat, idx) => (
            <Link 
              key={idx} 
              to={cat.link}
              className="group relative h-56 sm:h-72 lg:h-80 rounded overflow-hidden shadow-sm hover:shadow-lg transition-all"
            >
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-5">
                <div>
                  <h3 className="font-serif text-lg text-white font-medium">{cat.name}</h3>
                  <span className="text-[10px] text-brand-accent tracking-widest uppercase font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    View Designs →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. TOP SELLING SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-3 mb-8 border-b border-brand-border pb-4">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-brand-accent font-semibold">Connoisseur Favorites</span>
            <h2 className="text-2xl sm:text-3xl font-serif text-brand-dark mt-1">Top Selling Heirlooms</h2>
          </div>
          <Link to="/collections/top-sellers" className="text-xs font-semibold text-brand-accent uppercase tracking-luxury hover:underline shrink-0">
            View All ({mockProducts.length}) →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {heroProducts.map((product) => (
            <ProductCard key={product._id || product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* 4. BESPOKE CUSTOMIZATION CALLOUT BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-primary text-brand-sand rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-2 items-center border border-brand-accent/30 shadow-2xl">
          <div className="p-8 sm:p-14 space-y-5">
            <span className="text-xs uppercase tracking-widest text-brand-accent font-semibold">One-of-a-Kind Atelier</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-light leading-tight">
              Design Your Custom Dream Piece with Our Master Artisans
            </h2>
            <p className="text-xs sm:text-sm text-brand-sand/70 font-light leading-relaxed">
              Upload your reference sketch or photo. Choose 925 Silver or Solid Gold, lab-grown diamonds, and custom engraving. Receive 3D CAD renders and lifetime warranty.
            </p>
            <div className="pt-2">
              <Link 
                to="/customize" 
                className="inline-block bg-brand-accent hover:bg-brand-accentHover text-brand-dark px-7 py-3 text-xs font-semibold uppercase tracking-luxury rounded transition-all"
              >
                Start Bespoke Request
              </Link>
            </div>
          </div>
          <div className="h-full min-h-[300px]">
            <img 
              src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80" 
              alt="Artisanal Jewellery Craftsmanship"
              className="w-full h-full object-cover" 
            />
          </div>
        </div>
      </section>

      {/* 5. MEN & WOMEN CURATED SECTIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Women */}
        <div>
          <div className="flex items-end justify-between gap-3 mb-6">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-brand-accent font-semibold">Grace & Radiance</span>
              <h2 className="text-2xl font-serif text-brand-dark">The Women's Collection</h2>
            </div>
            <Link to="/collections/women" className="text-xs font-semibold text-brand-accent uppercase tracking-luxury hover:underline shrink-0">
              Explore Women →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {womenProducts.map((product) => (
              <ProductCard key={product._id || product.slug} product={product} />
            ))}
          </div>
        </div>

        {/* Men */}
        <div>
          <div className="flex items-end justify-between gap-3 mb-6">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-brand-accent font-semibold">Substance & Presence</span>
              <h2 className="text-2xl font-serif text-brand-dark">The Men's Sovereign Series</h2>
            </div>
            <Link to="/collections/men" className="text-xs font-semibold text-brand-accent uppercase tracking-luxury hover:underline shrink-0">
              Explore Men →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {menProducts.map((product) => (
              <ProductCard key={product._id || product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. "SEEN ON YOU" CUSTOMER REVIEWS & INSTAGRAM GALLERY */}
      <section className="bg-white py-16 border-t border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3 mb-10">
          <span className="text-[11px] uppercase tracking-widest text-brand-accent font-semibold">Community & Moments</span>
          <h2 className="text-3xl font-serif text-brand-dark">Seen on You: #AuraHeirloom</h2>
          <p className="text-xs text-brand-muted max-w-md mx-auto">
            Real clients celebrating milestone moments, proposals, and daily elegance in handcrafted Aura jewellery.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80', user: '@aarav.m', product: 'Imperial Solitaire Signet' },
            { img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80', user: '@meera_kapoor', product: 'Eternal Halo Pavé Ring' },
            { img: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80', user: '@priya.sharma', product: 'Lumière Diamond Bracelet' },
            { img: 'https://images.unsplash.com/photo-1611591475850-8b1e4a66a1a4?auto=format&fit=crop&w=600&q=80', user: '@rohan_v', product: 'Cuban Handcrafted Chain' }
          ].map((item, i) => (
            <div key={i} className="group relative rounded overflow-hidden aspect-square bg-brand-sand">
              <img src={item.img} alt={item.product} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-4">
                <span className="text-xs font-semibold">{item.user}</span>
                <span className="text-[11px] text-brand-sand/80 mt-1">{item.product}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;
