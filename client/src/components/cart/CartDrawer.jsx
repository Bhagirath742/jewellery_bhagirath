import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  toggleCartDrawer, removeFromCart, updateQuantity, 
  applyCoupon, removeCoupon, setOrderNote 
} from '../../store/slices/cartSlice';

export const CartDrawer = () => {
  const dispatch = useDispatch();
  const { items, isDrawerOpen, appliedCoupon, orderNote } = useSelector(state => state.cart);
  const { symbol, exchangeRate } = useSelector(state => state.currency);

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isDrawerOpen) return null;

  // Calculate Totals & Automatic Discounts
  const rawSubtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const convertedSubtotal = Math.round(rawSubtotal * exchangeRate);

  // Automatic Discount: Buy any 2 or more pieces -> 10% OFF
  const totalItemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  let autoDiscount = 0;
  if (totalItemCount >= 2) {
    autoDiscount = Math.round(convertedSubtotal * 0.10);
  }

  // Coupon Discount
  let couponDiscount = 0;
  if (appliedCoupon) {
    couponDiscount = Math.round((convertedSubtotal - autoDiscount) * (appliedCoupon.percent / 100));
  }

  const finalTotal = Math.max(0, convertedSubtotal - autoDiscount - couponDiscount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponInput.trim().toUpperCase() === 'AURA10') {
      dispatch(applyCoupon({ code: 'AURA10', percent: 10 }));
      setCouponError('');
    } else if (couponInput.trim().toUpperCase() === 'WELCOME15') {
      dispatch(applyCoupon({ code: 'WELCOME15', percent: 15 }));
      setCouponError('');
    } else {
      setCouponError('Invalid promotion code. Try AURA10 or WELCOME15.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => dispatch(toggleCartDrawer(false))}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-5 border-b border-brand-border flex items-center justify-between bg-brand-cream">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-brand-accent" />
              <h2 className="font-serif text-lg font-bold text-brand-dark">Your Jewellery Bag ({totalItemCount})</h2>
            </div>
            <button 
              onClick={() => dispatch(toggleCartDrawer(false))}
              className="p-1.5 text-brand-muted hover:text-brand-dark rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Automatic Discount Callout Progress */}
          <div className="bg-brand-sand px-4 py-2.5 text-xs text-brand-dark border-b border-brand-border flex items-center justify-between">
            {totalItemCount < 2 ? (
              <span>Add <strong>{2 - totalItemCount} more item</strong> to unlock 10% Bundle Discount!</span>
            ) : (
              <span className="text-emerald-700 font-medium">✨ 10% Bundle Savings Applied Automatically!</span>
            )}
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-3">
                <ShoppingBag className="w-12 h-12 text-brand-muted/40 stroke-[1]" />
                <p className="font-serif text-lg text-brand-dark">Your bag is currently empty</p>
                <button
                  onClick={() => dispatch(toggleCartDrawer(false))}
                  className="text-xs font-semibold uppercase tracking-luxury text-brand-accent underline"
                >
                  Explore Master Collection
                </button>
              </div>
            ) : (
              items.map((item, idx) => (
                <div key={idx} className="flex space-x-3.5 pb-4 border-b border-brand-border/60">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-20 h-20 object-cover rounded bg-brand-sand shrink-0 border border-brand-border"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-serif text-sm font-medium text-brand-dark line-clamp-1">{item.title}</h4>
                        <button 
                          onClick={() => dispatch(removeFromCart(idx))}
                          className="text-brand-muted hover:text-red-500 ml-2"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="text-[11px] text-brand-muted mt-0.5 space-x-2">
                        <span>{item.plating}</span>
                        {item.size && <span>• Size {item.size}</span>}
                      </div>

                      {item.engravingText && (
                        <div className="text-[10px] text-brand-accent italic mt-0.5">
                          Engraved: "{item.engravingText}"
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-brand-border rounded text-xs bg-brand-sand/50">
                        <button 
                          onClick={() => dispatch(updateQuantity({ index: idx, quantity: item.quantity - 1 }))}
                          className="px-2 py-1 hover:bg-brand-border"
                        >-</button>
                        <span className="px-2 font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => dispatch(updateQuantity({ index: idx, quantity: item.quantity + 1 }))}
                          className="px-2 py-1 hover:bg-brand-border"
                        >+</button>
                      </div>

                      <span className="font-serif text-sm font-bold text-brand-dark">
                        {symbol}{(Math.round(item.price * exchangeRate) * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer: Coupon, Totals & Checkout */}
          {items.length > 0 && (
            <div className="p-5 border-t border-brand-border bg-brand-cream space-y-3">
              
              {/* Promo Code Form */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Coupon code (e.g. AURA10)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="bg-white border border-brand-border text-xs px-3 py-2 rounded flex-1 uppercase tracking-wider"
                />
                <button 
                  type="submit" 
                  className="bg-brand-primary text-white px-4 text-xs font-semibold uppercase tracking-luxury rounded hover:bg-brand-accent transition-colors"
                >
                  Apply
                </button>
              </form>
              {couponError && <p className="text-[11px] text-red-600">{couponError}</p>}
              {appliedCoupon && (
                <div className="flex items-center justify-between text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded">
                  <span>Coupon <strong>{appliedCoupon.code}</strong> applied ({appliedCoupon.percent}% off)</span>
                  <button onClick={() => dispatch(removeCoupon())} className="text-red-500 font-bold ml-2">×</button>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-brand-muted pt-2 border-t border-brand-border/60">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-brand-dark font-medium">{symbol}{convertedSubtotal.toLocaleString()}</span>
                </div>
                {autoDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Bundle Discount (10%)</span>
                    <span>-{symbol}{autoDiscount.toLocaleString()}</span>
                  </div>
                )}
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Promo Coupon Discount</span>
                    <span>-{symbol}{couponDiscount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Insured Express Shipping</span>
                  <span className="text-emerald-700 font-semibold">FREE</span>
                </div>
                <div className="flex justify-between text-sm font-serif font-bold text-brand-dark pt-2 border-t border-brand-border">
                  <span>Estimated Total</span>
                  <span>{symbol}{finalTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <Link
                to="/checkout"
                onClick={() => dispatch(toggleCartDrawer(false))}
                className="w-full bg-brand-primary hover:bg-brand-accent text-white py-3.5 px-4 rounded text-xs font-semibold uppercase tracking-luxury transition-all shadow-lg flex items-center justify-center space-x-2"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="text-center text-[10px] text-brand-muted flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-accent" />
                <span>256-Bit Encrypted Checkout • Free 15-Day Replacements</span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
