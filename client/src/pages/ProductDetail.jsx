import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Star, ShieldCheck, RefreshCw, Truck, Heart, Share2, 
  HelpCircle, Check, Sparkles, MessageCircle, Ruler, ChevronDown 
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { openWarrantyModal } from '../store/slices/uiSlice';
import { addToCart } from '../store/slices/cartSlice';

export const ProductDetail = ({ product }) => {
  const dispatch = useDispatch();
  const { symbol, exchangeRate } = useSelector(state => state.currency);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedPlating, setSelectedPlating] = useState(product?.availablePlatings?.[0] || 'Yellow Gold');
  const [selectedSize, setSelectedSize] = useState(product?.availableSizes?.[1] || '16');
  const [quantity, setQuantity] = useState(1);
  const [engravingText, setEngravingText] = useState('');
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState(null);
  const [activeTab, setActiveTab] = useState('specs'); // 'specs' | 'care' | 'delivery'

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto py-20 px-4 text-center">
        <h2 className="font-serif text-2xl">Heirloom Piece Not Found</h2>
        <Link to="/collections/all" className="mt-4 inline-block text-xs font-semibold text-brand-accent uppercase underline">
          Return to Collection
        </Link>
      </div>
    );
  }

  const convertedPrice = Math.round(product.price * exchangeRate);
  const convertedCompare = product.compareAtPrice ? Math.round(product.compareAtPrice * exchangeRate) : null;

  const handlePincodeCheck = (e) => {
    e.preventDefault();
    if (pincode.length === 6) {
      setPincodeStatus({ available: true, message: 'Available! Insured Express delivery in 2-4 business days.' });
    } else {
      setPincodeStatus({ available: false, message: 'Please enter a valid 6-digit Indian PIN code.' });
    }
  };

  const handleAddAction = (buyNow = false) => {
    const payload = {
      product,
      variant: { plating: selectedPlating, size: selectedSize, metal: product.metal },
      quantity,
      engravingText: engravingText.trim()
    };

    if (product.requiresPlatingWarrantyNotice) {
      dispatch(openWarrantyModal(payload));
    } else {
      dispatch(addToCart(payload));
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream pb-24">
      
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-[11px] text-brand-muted flex items-center space-x-2">
        <Link to="/" className="hover:text-brand-dark">Home</Link>
        <span>/</span>
        <Link to="/collections/all" className="hover:text-brand-dark">Collection</Link>
        <span>/</span>
        <span className="text-brand-dark font-medium">{product.title}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT: Image Gallery with Zoom / Thumbnails */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-visible shrink-0">
              {product.images?.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-brand-accent' : 'border-transparent opacity-70 hover:opacity-100'}`}
                >
                  <img src={img.url} alt={img.alt || product.title} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main Featured Image */}
            <div className="flex-1 relative aspect-square bg-white rounded border border-brand-border overflow-hidden group">
              <img
                src={product.images?.[selectedImage]?.url || product.images?.[0]?.url}
                alt={product.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-125 cursor-crosshair"
              />
              <div className="absolute top-3 left-3 bg-brand-primary text-white text-[10px] font-semibold px-2.5 py-1 rounded tracking-widest uppercase">
                925 Hallmarked
              </div>
            </div>
          </div>

          {/* RIGHT: Product Details & Purchase Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-[11px] text-brand-accent font-semibold tracking-luxury uppercase">
                {product.subCategory} • {product.gender}
              </span>
              <h1 className="text-2xl sm:text-3xl font-serif font-normal text-brand-dark mt-1">
                {product.title}
              </h1>

              {/* Rating & SKU */}
              <div className="flex items-center justify-between text-xs text-brand-muted mt-2 pb-4 border-b border-brand-border">
                <div className="flex items-center space-x-1.5">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="font-medium text-brand-dark">4.9</span>
                  <span>({product.reviewCount || 24} Verified Reviews)</span>
                </div>
                <span>SKU: {product.sku}</span>
              </div>
            </div>

            {/* Pricing */}
            <div className="flex items-baseline space-x-3">
              <span className="font-serif text-3xl font-bold text-brand-dark">
                {symbol}{convertedPrice.toLocaleString()}
              </span>
              {convertedCompare && (
                <span className="text-sm text-brand-muted line-through font-light">
                  {symbol}{convertedCompare.toLocaleString()}
                </span>
              )}
              <span className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-medium">
                Inclusive of all taxes & GST
              </span>
            </div>

            {/* Plating / Finish Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider flex justify-between">
                <span>Select Plating Finish:</span>
                <span className="text-brand-accent">{selectedPlating}</span>
              </label>
              <div className="flex gap-2">
                {product.availablePlatings?.map((plating) => (
                  <button
                    key={plating}
                    onClick={() => setSelectedPlating(plating)}
                    className={`px-3 py-2 text-xs rounded border transition-all ${selectedPlating === plating ? 'border-brand-accent bg-brand-sand font-semibold' : 'border-brand-border bg-white hover:border-brand-dark'}`}
                  >
                    {plating}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector (If Ring/Bracelet) */}
            {product.availableSizes?.length > 0 && (
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-semibold text-brand-dark uppercase tracking-wider">
                    Ring Size (Indian Standard):
                  </label>
                  <button className="text-brand-accent underline flex items-center gap-1 text-[11px]">
                    <Ruler className="w-3 h-3" /> Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.availableSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-10 h-10 text-xs rounded border flex items-center justify-center transition-all ${selectedSize === size ? 'bg-brand-primary text-white border-brand-primary' : 'bg-white border-brand-border hover:border-brand-dark'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Free Custom Engraving Field */}
            {product.isCustomEngravable && (
              <div className="space-y-1.5 bg-brand-sand/50 p-3.5 rounded border border-brand-border">
                <label className="text-xs font-semibold text-brand-dark flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-brand-accent" />
                    Complimentary Custom Engraving
                  </span>
                  <span className="text-[10px] text-brand-muted">{engravingText.length}/{product.maxEngravingLength || 15}</span>
                </label>
                <input
                  type="text"
                  maxLength={product.maxEngravingLength || 15}
                  placeholder="e.g. Initials, Date, or Name"
                  value={engravingText}
                  onChange={(e) => setEngravingText(e.target.value)}
                  className="w-full bg-white text-xs px-3 py-2 rounded border border-brand-border focus:outline-none focus:border-brand-accent uppercase"
                />
              </div>
            )}

            {/* Quantity & Add to Bag / Buy Now */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center space-x-3">
                <div className="flex items-center border border-brand-border rounded bg-white">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2.5 text-xs hover:bg-brand-sand transition-colors"
                  >-</button>
                  <span className="px-3 text-xs font-semibold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2.5 text-xs hover:bg-brand-sand transition-colors"
                  >+</button>
                </div>

                <button
                  onClick={() => handleAddAction(false)}
                  className="flex-1 bg-brand-primary hover:bg-brand-accent text-white py-3 px-6 rounded text-xs font-semibold uppercase tracking-luxury transition-all shadow-md"
                >
                  Add to Bag
                </button>
              </div>

              {/* Ask an Expert / WhatsApp */}
              <button
                onClick={() => window.open(`https://wa.me/919876543210?text=I'm interested in ${product.title} (SKU: ${product.sku})`, '_blank')}
                className="w-full border border-brand-border hover:bg-brand-sand py-2.5 rounded text-xs font-medium text-brand-dark flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Ask a Jewellery Concierge on WhatsApp</span>
              </button>
            </div>

            {/* PIN Code Delivery Checker */}
            <div className="border-t border-brand-border pt-4 space-y-2">
              <span className="text-xs font-semibold text-brand-dark flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-brand-accent" />
                Check Delivery & Express Shipping
              </span>
              <form onSubmit={handlePincodeCheck} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit Pincode"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="bg-white border border-brand-border text-xs px-3 py-2 rounded flex-1 focus:outline-none focus:border-brand-accent"
                />
                <button type="submit" className="bg-brand-dark text-white px-4 text-xs font-medium rounded hover:bg-brand-accent transition-colors">
                  Check
                </button>
              </form>
              {pincodeStatus && (
                <p className={`text-xs ${pincodeStatus.available ? 'text-emerald-700' : 'text-red-600'}`}>
                  {pincodeStatus.message}
                </p>
              )}
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-brand-border text-[11px] text-brand-muted">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-accent" />
                <span>BIS Hallmarked 925 Silver</span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-brand-accent" />
                <span>Lifetime Free Replating</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-brand-accent" />
                <span>Complimentary Express Shipping</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-brand-accent" />
                <span>Authenticity Certificate Included</span>
              </div>
            </div>

          </div>

        </div>

        {/* Specifications Accordion & Care Details */}
        <div className="mt-16 bg-white rounded border border-brand-border p-6 sm:p-8 space-y-6">
          <div className="flex border-b border-brand-border space-x-6 text-sm font-serif">
            {['specs', 'care', 'shipping'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 capitalize transition-all border-b-2 ${activeTab === tab ? 'border-brand-accent text-brand-dark font-bold' : 'border-transparent text-brand-muted hover:text-brand-dark'}`}
              >
                {tab === 'specs' ? 'Jewellery Specifications' : tab === 'care' ? 'Lifetime Care & Replating' : 'Shipping & 15-Day Returns'}
              </button>
            ))}
          </div>

          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-brand-dark">
              <div className="flex justify-between py-2 border-b border-brand-sand">
                <span className="text-brand-muted">Base Metal Purity</span>
                <span className="font-medium">Solid 925 Sterling Silver</span>
              </div>
              <div className="flex justify-between py-2 border-b border-brand-sand">
                <span className="text-brand-muted">Plating Micron Grade</span>
                <span className="font-medium">18k Thick Micron Layer (Tarnish Resistant)</span>
              </div>
              <div className="flex justify-between py-2 border-b border-brand-sand">
                <span className="text-brand-muted">Gemstone Grade</span>
                <span className="font-medium">{product.stoneDetails?.stoneType || 'Flawless 5A Cubic Zirconia'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-brand-sand">
                <span className="text-brand-muted">Approximate Weight</span>
                <span className="font-medium">{product.weightGrams || '4.2'} grams</span>
              </div>
            </div>
          )}

          {activeTab === 'care' && (
            <div className="text-xs text-brand-muted space-y-2 leading-relaxed">
              <p>• Avoid direct contact with spray perfumes, chlorinated pools, and sanitizers.</p>
              <p>• Gently wipe with the complimentary microfibre polishing cloth provided in your luxury case after every wear.</p>
              <p>• Our lifetime replating guarantee covers regular restoration whenever you desire your piece renewed to its original showroom glory.</p>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="text-xs text-brand-muted space-y-2 leading-relaxed">
              <p>• All orders are shipped via discreet, fully insured courier partners with real-time OTP verification.</p>
              <p>• Enjoy hassle-free 15-day exchanges for size or model variations.</p>
            </div>
          )}
        </div>

      </div>

      {/* Sticky Mobile Add-to-Cart Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-brand-border p-3 shadow-2xl flex items-center justify-between">
        <div>
          <span className="text-[10px] text-brand-muted uppercase">Total Price</span>
          <div className="font-serif font-bold text-base text-brand-dark">
            {symbol}{convertedPrice.toLocaleString()}
          </div>
        </div>
        <button
          onClick={() => handleAddAction(false)}
          className="bg-brand-primary text-white text-xs font-semibold uppercase tracking-luxury py-2.5 px-6 rounded"
        >
          Add to Bag
        </button>
      </div>

    </div>
  );
};

export default ProductDetail;
