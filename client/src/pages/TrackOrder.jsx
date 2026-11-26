import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Package, Truck, CheckCircle2, Clock, MapPin, Search } from 'lucide-react';

export const TrackOrder = () => {
  const [searchParams] = useSearchParams();
  const initialOrderNum = searchParams.get('num') || '';
  
  const [orderNumber, setOrderNumber] = useState(initialOrderNum);
  const [phone, setPhone] = useState('');
  const [trackedOrder, setTrackedOrder] = useState(initialOrderNum ? {
    orderNumber: initialOrderNum,
    status: 'In Making / Handcrafting',
    courier: 'BlueDart Luxury Express',
    trackingNumber: 'BD789123019IN',
    destination: 'Gurugram, Haryana - 122002',
    estimatedDate: '29 Nov 2026',
    timeline: [
      { step: 'Order Placed & Confirmed', date: '26 Nov 2026, 11:30 AM', completed: true },
      { step: 'BIS Hallmarking & Quality Check', date: '26 Nov 2026, 03:00 PM', completed: true },
      { step: 'Artisan Atelier Handcrafting', date: 'In Progress', completed: true },
      { step: 'Dispatched via Insured Courier', date: 'Expected 28 Nov', completed: false },
      { step: 'Out for Delivery (OTP Verification)', date: 'Expected 29 Nov', completed: false }
    ]
  } : null);

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    if (orderNumber.trim()) {
      setTrackedOrder({
        orderNumber: orderNumber.trim(),
        status: 'In Making / Handcrafting',
        courier: 'BlueDart Luxury Express',
        trackingNumber: 'BD789123019IN',
        destination: 'India Delivery Hub',
        estimatedDate: '29 Nov 2026',
        timeline: [
          { step: 'Order Placed & Confirmed', date: '26 Nov 2026, 11:30 AM', completed: true },
          { step: 'BIS Hallmarking & Quality Check', date: '26 Nov 2026, 03:00 PM', completed: true },
          { step: 'Artisan Atelier Handcrafting', date: 'In Progress', completed: true },
          { step: 'Dispatched via Insured Courier', date: 'Expected 28 Nov', completed: false },
          { step: 'Out for Delivery (OTP Verification)', date: 'Expected 29 Nov', completed: false }
        ]
      });
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream py-12 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        <div className="text-center space-y-2 mb-8">
          <span className="text-xs uppercase tracking-luxury text-brand-accent font-semibold">Real-Time Logistics</span>
          <h1 className="font-serif text-3xl text-brand-dark">Track Your Bespoke Heirloom</h1>
          <p className="text-xs text-brand-muted">
            Enter your order reference ID and delivery phone number to track transit progress.
          </p>
        </div>

        {/* Search Input Box */}
        <form onSubmit={handleTrackSubmit} className="bg-white p-6 rounded border border-brand-border shadow-sm space-y-4 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-brand-dark font-medium mb-1">Order Reference ID</label>
              <input
                type="text"
                required
                placeholder="e.g. AUR-2611-8921"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 uppercase tracking-wide focus:border-brand-accent"
              />
            </div>
            <div>
              <label className="block text-brand-dark font-medium mb-1">Registered Phone Number</label>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-brand-primary hover:bg-brand-accent text-white text-xs font-semibold uppercase tracking-luxury rounded transition-all flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" />
            <span>Search Live Status</span>
          </button>
        </form>

        {/* Live Timeline Result */}
        {trackedOrder && (
          <div className="bg-white p-6 sm:p-8 rounded border border-brand-border shadow-md space-y-6 animate-fade-in">
            <div className="flex flex-wrap justify-between items-center pb-4 border-b border-brand-border gap-2">
              <div>
                <span className="text-xs text-brand-muted">Order Number:</span>
                <h3 className="font-serif text-xl font-bold text-brand-dark">{trackedOrder.orderNumber}</h3>
              </div>
              <div className="text-right">
                <span className="text-xs text-brand-muted">Estimated Delivery:</span>
                <div className="text-sm font-semibold text-emerald-700">{trackedOrder.estimatedDate}</div>
              </div>
            </div>

            {/* Courier info */}
            <div className="bg-brand-sand/50 p-4 rounded text-xs grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <span className="text-brand-muted">Courier Partner:</span>
                <strong className="text-brand-dark ml-2">{trackedOrder.courier}</strong>
              </div>
              <div>
                <span className="text-brand-muted">Airway Bill (AWB):</span>
                <strong className="text-brand-dark ml-2">{trackedOrder.trackingNumber}</strong>
              </div>
            </div>

            {/* Step-by-Step Timeline */}
            <div className="space-y-4 pt-2">
              <h4 className="font-serif text-sm font-semibold text-brand-dark">Fulfillment & Transit Milestones</h4>
              <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-brand-border">
                {trackedOrder.timeline.map((item, idx) => (
                  <div key={idx} className="relative flex items-start space-x-3">
                    <div className={`absolute -left-6 top-1 w-4 h-4 rounded-full flex items-center justify-center ${item.completed ? 'bg-emerald-600 text-white' : 'bg-brand-border text-brand-muted'}`}>
                      <CheckCircle2 className="w-3 h-3" />
                    </div>
                    <div>
                      <h5 className={`text-xs font-semibold ${item.completed ? 'text-brand-dark' : 'text-brand-muted'}`}>
                        {item.step}
                      </h5>
                      <span className="text-[11px] text-brand-muted">{item.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default TrackOrder;
