import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, Sparkles, Eye } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { openWarrantyModal } from '../../store/slices/uiSlice';
import { addToCart } from '../../store/slices/cartSlice';

export const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { symbol, exchangeRate } = useSelector(state => state.currency);
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const primaryImage = product.images?.[0]?.url || 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80';
  const secondaryImage = product.images?.[1]?.url || primaryImage;

  const convertedPrice = Math.round(product.price * exchangeRate);
  const convertedCompare = product.compareAtPrice ? Math.round(product.compareAtPrice * exchangeRate) : null;
  const discountPercent = product.compareAtPrice 
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100) 
    : 0;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.requiresPlatingWarrantyNotice) {
      dispatch(openWarrantyModal({
        product,
        variant: { plating: product.availablePlatings?.[0] || 'Yellow Gold' },
        quantity: 1
      }));
    } else {
      dispatch(addToCart({
        product,
        variant: { plating: product.availablePlatings?.[0] || 'Yellow Gold' },
        quantity: 1
      }));
    }
  };

  return (
    <div 
      className="group relative flex flex-col bg-white rounded-sm overflow-hidden border border-brand-border/40 hover:shadow-xl transition-all duration-500"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Gallery / Hover Container */}
      <Link to={`/product/${product.slug}`} className="relative aspect-square w-full overflow-hidden bg-brand-sand block">
        <img
          src={isHovered ? secondaryImage : primaryImage}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-all duration-700 transform group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
          {product.isTopSeller && (
            <span className="bg-brand-primary text-brand-sand text-[9px] font-semibold px-2 py-0.5 rounded tracking-widest uppercase">
              Bestseller
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-brand-accent text-white text-[9px] font-bold px-2 py-0.5 rounded tracking-wide">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsWishlisted(!isWishlisted);
          }}
          className="absolute top-2.5 right-2.5 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm text-brand-primary hover:text-red-500 hover:bg-white transition-all shadow-sm"
          aria-label="Save to Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
        </button>

        {/* Quick Add Overlay on Desktop Hover */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={handleQuickAdd}
            className="w-full bg-white/95 hover:bg-brand-primary hover:text-white text-brand-dark py-2 text-xs font-semibold tracking-luxury uppercase transition-all shadow-lg rounded-sm"
          >
            + Quick Add
          </button>
        </div>
      </Link>

      {/* Product Details */}
      <div className="p-3.5 flex flex-col flex-grow justify-between bg-white">
        <div>
          {/* Metal & Subcategory */}
          <div className="flex items-center justify-between text-[10px] text-brand-muted tracking-wider uppercase mb-1">
            <span>{product.subCategory || 'Bespoke Silver'}</span>
            <span className="text-brand-accent font-medium">925 Hallmarked</span>
          </div>

          {/* Title */}
          <Link to={`/product/${product.slug}`}>
            <h3 className="font-serif text-sm font-medium text-brand-dark hover:text-brand-accent transition-colors line-clamp-1">
              {product.title}
            </h3>
          </Link>

          {/* Star Rating */}
          <div className="flex items-center space-x-1.5 mt-1 text-[11px] text-brand-muted">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span>({product.reviewCount || 14})</span>
          </div>
        </div>

        {/* Pricing */}
        <div className="mt-2.5 pt-2 border-t border-brand-border/40 flex items-baseline space-x-2">
          <span className="font-serif text-base font-bold text-brand-dark">
            {symbol}{convertedPrice.toLocaleString()}
          </span>
          {convertedCompare && (
            <span className="text-xs text-brand-muted line-through font-light">
              {symbol}{convertedCompare.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
