import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShieldCheck, CreditCard, Banknote, Truck, CheckCircle2, 
  ArrowRight, Lock, Sparkles 
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';

export const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, appliedCoupon } = useSelector(state => state.cart);
  const { symbol, exchangeRate } = useSelector(state => state.currency);
  const { user, isAuthenticated } = useSelector(state => state.auth);

  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(null);

  const [formData, setFormData] = useState({
    name: user?.name || 'Aarav Singhania',
    email: user?.email || 'aarav@example.com',
    phone: user?.phone || '9876543210',
    addressLine1: 'Villa 14, Magnolia Gardens, Golf Course Road',
    addressLine2: 'DLF Phase 5',
    city: 'Gurugram',
    state: 'Haryana',
    pincode: '122002',
    orderNotes: ''
  });

  // Calculate Totals
  const rawSubtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const subtotal = Math.round(rawSubtotal * exchangeRate);
  
  // 10% Bundle Discount
  const autoDiscount = items.reduce((sum, item) => sum + item.quantity, 0) >= 2 
    ? Math.round(subtotal * 0.10) 
    : 0;

  // Coupon Discount
  const couponDiscount = appliedCoupon 
    ? Math.round((subtotal - autoDiscount) * (appliedCoupon.percent / 100)) 
    : 0;

  // GST 3% for India
  const taxableAmount = subtotal - autoDiscount - couponDiscount;
  const gstAmount = Math.round(taxableAmount * 0.03);
  const grandTotal = taxableAmount + gstAmount;

  const handlePincodeAutofill = (pincodeVal) => {
    setFormData(prev => ({ ...prev, pincode: pincodeVal }));
    if (pincodeVal === '110001') {
      setFormData(prev => ({ ...prev, city: 'New Delhi', state: 'Delhi' }));
    } else if (pincodeVal === '400001') {
      setFormData(prev => ({ ...prev, city: 'Mumbai', state: 'Maharashtra' }));
    } else if (pincodeVal === '560001') {
      setFormData(prev => ({ ...prev, city: 'Bengaluru', state: 'Karnataka' }));
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate Razorpay / COD processing
    setTimeout(() => {
      setIsProcessing(false);
      const generatedOrder = {
        orderNumber: `AUR-${Date.now().toString().slice(-6)}`,
        invoiceNumber: `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        customer: formData,
        items,
        subtotal,
        gstAmount,
        grandTotal,
        paymentMethod,
        date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }),
        trackingNumber: `BD${Math.floor(100000000 + Math.random() * 900000000)}IN`
      };
      setOrderComplete(generatedOrder);
      localStorage.removeItem('aura_cart');
    }, 1200);
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-brand-cream py-16 px-4">
        <div className="max-w-2xl mx-auto bg-white p-8 sm:p-12 rounded border border-brand-border shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <span className="text-xs uppercase tracking-luxury text-brand-accent font-semibold">Order Confirmed & Insured</span>
            <h1 className="font-serif text-3xl text-brand-dark mt-1">Thank you for choosing AURA & CO.</h1>
            <p className="text-xs text-brand-muted mt-2">
              Your bespoke creation has entered our artisan atelier. An SMS and confirmation email with tracking details have been dispatched to <strong>{orderComplete.customer.email}</strong>.
            </p>
          </div>

          <div className="bg-brand-sand p-4 rounded text-xs space-y-2 text-left">
            <div className="flex justify-between border-b border-brand-border pb-2">
              <span className="text-brand-muted">Order Number:</span>
              <strong className="text-brand-dark">{orderComplete.orderNumber}</strong>
            </div>
            <div className="flex justify-between border-b border-brand-border pb-2">
              <span className="text-brand-muted">GST Tax Invoice:</span>
              <strong className="text-brand-dark">{orderComplete.invoiceNumber}</strong>
            </div>
            <div className="flex justify-between border-b border-brand-border pb-2">
              <span className="text-brand-muted">BlueDart Tracking ID:</span>
              <strong className="text-brand-dark">{orderComplete.trackingNumber}</strong>
            </div>
            <div className="flex justify-between font-serif text-sm pt-1">
              <span>Total Paid:</span>
              <strong>{symbol}{orderComplete.grandTotal.toLocaleString()}</strong>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              to={`/track-order?num=${orderComplete.orderNumber}`}
              className="flex-1 py-3 bg-brand-primary hover:bg-brand-accent text-white text-xs font-semibold uppercase tracking-luxury rounded transition-all"
            >
              Track Order Status
            </Link>
            <Link
              to="/"
              className="flex-1 py-3 border border-brand-border hover:bg-brand-sand text-brand-dark text-xs font-semibold uppercase tracking-luxury rounded transition-all"
            >
              Continue Exploring
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-cream py-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl text-brand-dark">Secure Concierge Checkout</h1>
          <p className="text-xs text-brand-muted mt-1">Discreet luxury packaging with tamper-evident seal and 100% transit insurance.</p>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Customer & Address Details */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Contact Information */}
            <div className="bg-white p-6 rounded border border-brand-border space-y-4">
              <h3 className="font-serif text-base font-semibold text-brand-dark">1. Client Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-brand-muted mb-1 font-medium">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                  />
                </div>
                <div>
                  <label className="block text-brand-muted mb-1 font-medium">Mobile Number (For Delivery OTP)</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-brand-muted mb-1 font-medium">Email Address (For Tax Invoice)</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white p-6 rounded border border-brand-border space-y-4">
              <h3 className="font-serif text-base font-semibold text-brand-dark">2. Delivery Address</h3>
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block text-brand-muted mb-1 font-medium">House / Suite / Apartment</label>
                  <input
                    type="text"
                    required
                    value={formData.addressLine1}
                    onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                    className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                  />
                </div>
                <div>
                  <label className="block text-brand-muted mb-1 font-medium">Locality / Landmark</label>
                  <input
                    type="text"
                    value={formData.addressLine2}
                    onChange={(e) => setFormData({ ...formData, addressLine2: e.target.value })}
                    className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-brand-muted mb-1 font-medium">PIN Code</label>
                    <input
                      type="text"
                      maxLength={6}
                      required
                      value={formData.pincode}
                      onChange={(e) => handlePincodeAutofill(e.target.value)}
                      className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-brand-muted mb-1 font-medium">City</label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-brand-muted mb-1 font-medium">State</label>
                    <input
                      type="text"
                      required
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="bg-white p-6 rounded border border-brand-border space-y-4">
              <h3 className="font-serif text-base font-semibold text-brand-dark">3. Payment Method</h3>
              <div className="space-y-3">
                <label className={`flex items-center justify-between p-4 rounded border cursor-pointer transition-all ${paymentMethod === 'razorpay' ? 'border-brand-accent bg-brand-sand/40' : 'border-brand-border'}`}>
                  <div className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'razorpay'}
                      onChange={() => setPaymentMethod('razorpay')}
                      className="text-brand-accent focus:ring-0"
                    />
                    <div>
                      <div className="text-xs font-semibold text-brand-dark">Razorpay Secure Checkout</div>
                      <div className="text-[11px] text-brand-muted">UPI (Google Pay / PhonePe / Paytm), Credit/Debit Cards, NetBanking</div>
                    </div>
                  </div>
                  <CreditCard className="w-5 h-5 text-brand-accent" />
                </label>

                <label className={`flex items-center justify-between p-4 rounded border cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-brand-accent bg-brand-sand/40' : 'border-brand-border'}`}>
                  <div className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="text-brand-accent focus:ring-0"
                    />
                    <div>
                      <div className="text-xs font-semibold text-brand-dark">Cash on Delivery (COD)</div>
                      <div className="text-[11px] text-brand-muted">Pay in cash or UPI upon delivery by courier executive</div>
                    </div>
                  </div>
                  <Banknote className="w-5 h-5 text-brand-muted" />
                </label>
              </div>
            </div>

          </div>

          {/* Right: Order Summary Sidebar */}
          <div className="lg:col-span-5">
            <div className="bg-white p-6 rounded border border-brand-border space-y-5 sticky top-28 shadow-sm">
              <h3 className="font-serif text-base font-semibold text-brand-dark pb-2 border-b border-brand-border">
                Order Summary ({items.length} items)
              </h3>

              <div className="space-y-3 max-h-60 overflow-y-auto">
                {items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs">
                    <div className="flex items-center space-x-3">
                      <img src={item.image} alt={item.title} className="w-12 h-12 object-cover rounded bg-brand-sand border border-brand-border" />
                      <div>
                        <div className="font-medium text-brand-dark line-clamp-1">{item.title}</div>
                        <div className="text-[10px] text-brand-muted">{item.plating} • Qty {item.quantity}</div>
                      </div>
                    </div>
                    <span className="font-serif font-bold text-brand-dark">
                      {symbol}{(Math.round(item.price * exchangeRate) * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 text-xs text-brand-muted border-t border-brand-border pt-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{symbol}{subtotal.toLocaleString()}</span>
                </div>
                {autoDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Bundle Discount (10%)</span>
                    <span>-{symbol}{autoDiscount.toLocaleString()}</span>
                  </div>
                )}
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Promo Coupon ({appliedCoupon.code})</span>
                    <span>-{symbol}{couponDiscount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>GST (3% Indian Jewellery Tax)</span>
                  <span>{symbol}{gstAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Insured Express Shipping</span>
                  <span className="text-emerald-700 font-semibold">FREE</span>
                </div>
                <div className="flex justify-between text-base font-serif font-bold text-brand-dark border-t border-brand-border pt-3">
                  <span>Total Amount</span>
                  <span>{symbol}{grandTotal.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-3.5 bg-brand-primary hover:bg-brand-accent text-white text-xs font-semibold uppercase tracking-luxury rounded transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" />
                <span>{isProcessing ? 'Securing Transaction...' : `Pay ${symbol}${grandTotal.toLocaleString()} & Complete`}</span>
              </button>

              <div className="text-center text-[10px] text-brand-muted flex items-center justify-center gap-1.5 pt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-accent" />
                <span>BIS Hallmarked • Lifetime Warranty Included</span>
              </div>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Checkout;
