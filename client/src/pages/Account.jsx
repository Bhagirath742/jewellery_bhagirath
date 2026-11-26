import React, { useState } from 'react';
import { 
  User, Package, MapPin, Heart, Shield, Download, 
  RefreshCw, LogOut, ExternalLink, Clock 
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { useNavigate } from 'react-router-dom';

export const Account = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(state => state.auth);
  const { symbol, exchangeRate } = useSelector(state => state.currency);

  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'addresses' | 'warranty'

  const sampleOrders = [
    {
      orderNumber: 'AUR-2611-8921',
      date: '24 Nov 2026',
      status: 'Shipped',
      total: 8998,
      items: [
        {
          title: 'Imperial Solitaire Signet Ring',
          plating: 'Yellow Gold',
          size: '18',
          price: 4499,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80'
        },
        {
          title: 'Eternal Halo Pavé Solitaire Ring',
          plating: 'Rose Gold',
          size: '14',
          price: 4499,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80'
        }
      ],
      trackingId: 'BD789123019IN',
      courier: 'BlueDart Luxury Express'
    }
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-brand-cream py-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Welcome Header */}
        <div className="bg-white p-6 rounded border border-brand-border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 shadow-sm">
          <div>
            <span className="text-[10px] uppercase tracking-luxury text-brand-accent font-semibold">Client Private Vault</span>
            <h1 className="font-serif text-2xl text-brand-dark">Welcome, {user?.name || 'Aarav Singhania'}</h1>
            <p className="text-xs text-brand-muted">{user?.email || 'aarav@example.com'} • {user?.phone || '+91 98765 43210'}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-xs text-red-600 hover:text-red-700 font-semibold uppercase tracking-wider"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar Navigation */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded border border-brand-border p-2 space-y-1">
              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded text-xs font-semibold transition-all ${activeTab === 'orders' ? 'bg-brand-sand text-brand-accent' : 'text-brand-dark hover:bg-brand-sand/50'}`}
              >
                <Package className="w-4 h-4" />
                <span>Bespoke Order History</span>
              </button>

              <button
                onClick={() => setActiveTab('addresses')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded text-xs font-semibold transition-all ${activeTab === 'addresses' ? 'bg-brand-sand text-brand-accent' : 'text-brand-dark hover:bg-brand-sand/50'}`}
              >
                <MapPin className="w-4 h-4" />
                <span>Saved Addresses</span>
              </button>

              <button
                onClick={() => setActiveTab('warranty')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded text-xs font-semibold transition-all ${activeTab === 'warranty' ? 'bg-brand-sand text-brand-accent' : 'text-brand-dark hover:bg-brand-sand/50'}`}
              >
                <Shield className="w-4 h-4" />
                <span>Lifetime Warranty Vault</span>
              </button>
            </div>
          </div>

          {/* Main Tab Content */}
          <div className="lg:col-span-9">
            
            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <h3 className="font-serif text-lg font-semibold text-brand-dark">Order History & Invoices</h3>
                {sampleOrders.map((order, idx) => (
                  <div key={idx} className="bg-white rounded border border-brand-border p-6 space-y-4 shadow-sm">
                    <div className="flex flex-wrap justify-between items-center pb-4 border-b border-brand-border gap-2 text-xs">
                      <div>
                        <span className="text-brand-muted">Order ID: </span>
                        <strong className="text-brand-dark">{order.orderNumber}</strong>
                        <span className="text-brand-muted ml-3">Date: {order.date}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded font-medium text-[11px]">
                          {order.status}
                        </span>
                        <button 
                          onClick={() => alert(`Downloading GST Tax Invoice for order ${order.orderNumber}`)}
                          className="flex items-center gap-1 text-brand-accent hover:underline font-semibold"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>GST Invoice</span>
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {order.items.map((item, iIdx) => (
                        <div key={iIdx} className="flex justify-between items-center text-xs">
                          <div className="flex items-center space-x-3">
                            <img src={item.image} alt={item.title} className="w-14 h-14 object-cover rounded bg-brand-sand border border-brand-border" />
                            <div>
                              <h4 className="font-medium text-brand-dark">{item.title}</h4>
                              <p className="text-[11px] text-brand-muted">{item.plating} • Size {item.size} • Qty {item.quantity}</p>
                            </div>
                          </div>
                          <span className="font-serif font-bold text-brand-dark">
                            {symbol}{Math.round(item.price * exchangeRate).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap justify-between items-center pt-4 border-t border-brand-border text-xs gap-3">
                      <div className="flex items-center gap-2 text-brand-muted">
                        <Clock className="w-4 h-4 text-brand-accent" />
                        <span>Courier: <strong>{order.courier}</strong> ({order.trackingId})</span>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => navigate(`/track-order?num=${order.orderNumber}`)}
                          className="px-3 py-1.5 bg-brand-sand hover:bg-brand-border text-brand-dark rounded font-medium"
                        >
                          Track Package
                        </button>
                        <button 
                          onClick={() => alert('Return & Size Exchange initiated. Our courier will inspect the seal.')}
                          className="px-3 py-1.5 border border-brand-border hover:bg-brand-sand text-brand-dark rounded font-medium"
                        >
                          Request Size Exchange
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <div className="bg-white rounded border border-brand-border p-6 space-y-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-serif text-lg font-semibold text-brand-dark">Saved Delivery Addresses</h3>
                  <button 
                    onClick={() => alert('New address modal')}
                    className="text-xs bg-brand-primary text-white px-3 py-2 rounded uppercase tracking-wider font-semibold hover:bg-brand-accent transition-colors"
                  >
                    + Add New Address
                  </button>
                </div>

                <div className="border border-brand-border p-4 rounded bg-brand-sand/30 space-y-1 text-xs">
                  <div className="flex justify-between">
                    <strong className="text-brand-dark">{user?.name || 'Aarav Singhania'} (Default)</strong>
                    <span className="text-[10px] bg-brand-accent text-white px-2 py-0.5 rounded uppercase">Home</span>
                  </div>
                  <p className="text-brand-muted">Villa 14, Magnolia Gardens, Golf Course Road</p>
                  <p className="text-brand-muted">DLF Phase 5, Gurugram, Haryana - 122002</p>
                  <p className="text-brand-muted">Phone: +91 98765 43210</p>
                </div>
              </div>
            )}

            {/* Warranty Vault Tab */}
            {activeTab === 'warranty' && (
              <div className="bg-white rounded border border-brand-border p-6 space-y-4">
                <div className="flex items-center space-x-2 text-brand-accent">
                  <Shield className="w-6 h-6" />
                  <h3 className="font-serif text-lg font-semibold text-brand-dark">Heirloom Lifetime Replating Certificates</h3>
                </div>
                <p className="text-xs text-brand-muted leading-relaxed">
                  Every piece crafted in hallmarked 925 sterling silver is backed by our eternal replating warranty. Bring or courier your authenticated piece with this digital certificate to restore its micron gold brilliance at zero artisan labor cost.
                </p>
                <div className="border border-brand-accent/40 bg-brand-sand/50 p-4 rounded space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <div>
                      <strong className="text-brand-dark">Imperial Solitaire Signet Ring</strong>
                      <div className="text-[10px] text-brand-muted">Certificate ID: #AUR-CERT-9921 • Active</div>
                    </div>
                    <button 
                      onClick={() => alert('Lifetime Replating Request Submitted to Atelier Concierge')}
                      className="px-3 py-1.5 bg-brand-accent text-white text-xs font-semibold rounded uppercase tracking-wider hover:bg-brand-accentHover"
                    >
                      Book Free Replating
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};

export default Account;
