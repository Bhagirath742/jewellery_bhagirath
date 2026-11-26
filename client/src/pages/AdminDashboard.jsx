import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingBag, Package, Sparkles, 
  Settings, Users, LifeBuoy, AlertTriangle, ArrowUpRight, 
  DollarSign, CheckCircle2, TrendingUp, Filter, Plus, Edit 
} from 'lucide-react';
import { useSelector } from 'react-redux';

export const AdminDashboard = () => {
  const { symbol } = useSelector(state => state.currency);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'orders' | 'products' | 'bespoke'

  // Mock Admin Dashboard Data
  const [orders, setOrders] = useState([
    {
      id: 'AUR-2611-8921',
      customer: 'Aarav Singhania',
      phone: '+91 98765 43210',
      items: 'Imperial Solitaire Signet + 1 more',
      total: 8998,
      status: 'In making',
      payment: 'Paid (Razorpay)',
      date: '26 Nov 2026'
    },
    {
      id: 'AUR-2611-7442',
      customer: 'Meera Kapoor',
      phone: '+91 98112 33445',
      items: 'Celeste Dainty Mangalsutra',
      total: 6499,
      status: 'Shipped',
      payment: 'Paid (Razorpay)',
      date: '25 Nov 2026'
    },
    {
      id: 'AUR-2611-6102',
      customer: 'Rohan Verma',
      phone: '+91 99887 76655',
      items: 'Cuban Curb Handcrafted Chain',
      total: 5499,
      status: 'Confirmed',
      payment: 'Cash on Delivery',
      date: '25 Nov 2026'
    }
  ]);

  const [customRequests, setCustomRequests] = useState([
    {
      id: 'BESPOKE-2026-8812',
      client: 'Pooja Bhatt',
      phone: '+91 98711 00223',
      type: 'Vintage Halo Engagement Ring',
      budget: '₹35,000 - ₹75,000',
      metal: 'Solid 14k Hallmarked Gold',
      status: 'New',
      hasPhoto: true,
      assigned: 'Lead Atelier Designer'
    },
    {
      id: 'BESPOKE-2026-7731',
      client: 'Vikramaditya Rao',
      phone: '+91 98223 44556',
      type: 'Family Crest Signet Ring',
      budget: '₹15,000 - ₹35,000',
      metal: '925 Sterling Silver + 18k Micron Gold',
      status: 'Design approved',
      hasPhoto: true,
      assigned: 'Senior Master Sculptor'
    }
  ]);

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
  };

  const updateBespokeStatus = (reqId, newStatus) => {
    setCustomRequests(customRequests.map(r => r.id === reqId ? { ...r, status: newStatus } : r));
  };

  return (
    <div className="min-h-screen bg-brand-cream py-8 px-4 sm:px-6 lg:px-8 pb-24">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Admin Header */}
        <div className="bg-brand-primary text-brand-sand p-6 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xl border border-brand-accent/30">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-brand-accent text-brand-dark text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                Super Admin
              </span>
              <span className="text-xs text-brand-sand/70">Atelier Operations Hub</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-normal mt-1">AURA & CO. Executive Command</h1>
          </div>
          <div className="flex items-center space-x-3 text-xs">
            <Link to="/" className="border border-brand-sand/30 hover:border-brand-accent px-4 py-2 rounded text-brand-sand transition-colors">
              View Live Storefront →
            </Link>
          </div>
        </div>

        {/* Admin Tab Switcher */}
        <div className="flex border-b border-brand-border text-xs font-medium space-x-2">
          {[
            { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
            { id: 'orders', label: 'Orders & Fulfillment', icon: Package },
            { id: 'bespoke', label: 'Bespoke Custom Requests', icon: Sparkles },
            { id: 'products', label: 'Inventory & Catalogue', icon: ShoppingBag }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-t border-t border-l border-r transition-all ${activeTab === tab.id ? 'bg-white border-brand-border text-brand-dark font-semibold shadow-sm' : 'border-transparent text-brand-muted hover:text-brand-dark'}`}
              >
                <Icon className="w-4 h-4 text-brand-accent" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 1. OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Top Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded border border-brand-border shadow-sm">
                <span className="text-[11px] text-brand-muted uppercase font-medium">Monthly Revenue</span>
                <div className="font-serif text-2xl font-bold text-brand-dark mt-1">₹3,84,500</div>
                <div className="text-[11px] text-emerald-600 font-medium mt-1 flex items-center gap-0.5">
                  <TrendingUp className="w-3.5 h-3.5" /> +18.4% vs last month
                </div>
              </div>

              <div className="bg-white p-5 rounded border border-brand-border shadow-sm">
                <span className="text-[11px] text-brand-muted uppercase font-medium">Bespoke Orders</span>
                <div className="font-serif text-2xl font-bold text-brand-dark mt-1">48 Orders</div>
                <span className="text-[11px] text-brand-muted">3 in artisanal making</span>
              </div>

              <div className="bg-white p-5 rounded border border-brand-border shadow-sm">
                <span className="text-[11px] text-brand-muted uppercase font-medium">Custom Requests</span>
                <div className="font-serif text-2xl font-bold text-brand-accent mt-1">6 Active</div>
                <span className="text-[11px] text-brand-muted">2 awaiting 3D CAD approvals</span>
              </div>

              <div className="bg-white p-5 rounded border border-brand-border shadow-sm">
                <span className="text-[11px] text-brand-muted uppercase font-medium">Open Support Tickets</span>
                <div className="font-serif text-2xl font-bold text-amber-600 mt-1">2 Tickets</div>
                <span className="text-[11px] text-brand-muted">Ring size exchanges</span>
              </div>
            </div>

            {/* Recent Orders Overview Table */}
            <div className="bg-white rounded border border-brand-border p-6 space-y-4 shadow-sm">
              <div className="flex justify-between items-center pb-2 border-b border-brand-border">
                <h3 className="font-serif text-lg font-semibold text-brand-dark">Latest Bespoke Client Orders</h3>
                <button 
                  onClick={() => setActiveTab('orders')} 
                  className="text-xs font-semibold text-brand-accent hover:underline uppercase tracking-luxury"
                >
                  Manage All Orders →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-brand-border text-brand-muted uppercase text-[10px] tracking-wider">
                      <th className="pb-3">Order ID</th>
                      <th className="pb-3">Client</th>
                      <th className="pb-3">Creation</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3">Payment</th>
                      <th className="pb-3 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-sand">
                    {orders.map((o) => (
                      <tr key={o.id} className="hover:bg-brand-sand/30 transition-colors">
                        <td className="py-3 font-semibold text-brand-dark">{o.id}</td>
                        <td className="py-3">{o.customer}</td>
                        <td className="py-3 text-brand-muted">{o.items}</td>
                        <td className="py-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${o.status === 'In making' ? 'bg-amber-100 text-amber-800' : o.status === 'Shipped' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'}`}>
                            {o.status}
                          </span>
                        </td>
                        <td className="py-3 text-[11px] text-brand-muted">{o.payment}</td>
                        <td className="py-3 text-right font-serif font-bold text-brand-dark">₹{o.total.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 2. ORDERS MANAGEMENT TAB */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded border border-brand-border p-6 space-y-6 shadow-sm">
            <div className="flex flex-wrap justify-between items-center pb-4 border-b border-brand-border gap-4">
              <div>
                <h3 className="font-serif text-xl font-semibold text-brand-dark">Order Management & Logistics</h3>
                <p className="text-xs text-brand-muted">Update statuses, assign BlueDart tracking IDs, and generate GST invoices.</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => alert('Exporting orders to CSV...')}
                  className="px-3 py-1.5 border border-brand-border text-xs rounded hover:bg-brand-sand text-brand-dark"
                >
                  Export CSV
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="border border-brand-border p-4 rounded bg-brand-sand/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <strong className="text-sm font-serif text-brand-dark">{order.id}</strong>
                      <span className="text-brand-muted">• {order.date}</span>
                    </div>
                    <div className="text-brand-muted mt-1">
                      {order.customer} ({order.phone}) • {order.items}
                    </div>
                    <div className="text-[11px] text-brand-accent mt-0.5 font-medium">
                      Payment: {order.payment}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-serif font-bold text-sm text-brand-dark">₹{order.total.toLocaleString()}</span>
                    
                    {/* Status Changer */}
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                      className="bg-white border border-brand-border text-xs rounded px-2.5 py-1.5 focus:border-brand-accent cursor-pointer"
                    >
                      <option value="Confirmed">Confirmed</option>
                      <option value="In making">In Making (Atelier)</option>
                      <option value="Shipped">Dispatched (BlueDart)</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>

                    <button 
                      onClick={() => alert(`Printing GST Invoice & BlueDart Shipping Label for ${order.id}`)}
                      className="px-3 py-1.5 bg-brand-primary text-white rounded text-xs hover:bg-brand-accent transition-colors"
                    >
                      Print Label
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. BESPOKE CUSTOM REQUESTS TAB */}
        {activeTab === 'bespoke' && (
          <div className="bg-white rounded border border-brand-border p-6 space-y-6 shadow-sm">
            <div className="flex justify-between items-center pb-4 border-b border-brand-border">
              <div>
                <h3 className="font-serif text-xl font-semibold text-brand-dark">Custom Jewellery Requests (Atelier Desk)</h3>
                <p className="text-xs text-brand-muted">Review client sketches, allocate 3D CAD sculptors, and issue quotations.</p>
              </div>
            </div>

            <div className="space-y-4">
              {customRequests.map((req) => (
                <div key={req.id} className="border border-brand-border p-5 rounded space-y-3 bg-brand-sand/10">
                  <div className="flex flex-wrap justify-between items-center border-b border-brand-border/60 pb-3 gap-2 text-xs">
                    <div>
                      <strong className="text-sm font-serif text-brand-dark">{req.id}</strong>
                      <span className="text-brand-muted ml-2">Client: <strong>{req.client}</strong> ({req.phone})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-brand-muted">Status:</span>
                      <select
                        value={req.status}
                        onChange={(e) => updateBespokeStatus(req.id, e.target.value)}
                        className="bg-white border border-brand-border text-xs rounded px-2 py-1 focus:border-brand-accent"
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted via WhatsApp</option>
                        <option value="Design approved">3D CAD Approved</option>
                        <option value="In making">In Making</option>
                        <option value="Dispatched">Dispatched</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-brand-dark">
                    <div>
                      <span className="text-brand-muted block text-[10px] uppercase">Design Concept</span>
                      <strong className="font-medium">{req.type}</strong>
                    </div>
                    <div>
                      <span className="text-brand-muted block text-[10px] uppercase">Budget & Metal</span>
                      <span>{req.budget} • {req.metal}</span>
                    </div>
                    <div>
                      <span className="text-brand-muted block text-[10px] uppercase">Allocated Specialist</span>
                      <span className="text-brand-accent font-medium">{req.assigned}</span>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-brand-border/60 text-xs">
                    <button 
                      onClick={() => alert(`Opening 3D CAD Upload & Quotation generator for ${req.id}`)}
                      className="px-3 py-1.5 bg-brand-primary text-white rounded hover:bg-brand-accent font-medium"
                    >
                      Send 3D CAD & Quotation
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. PRODUCTS & INVENTORY TAB */}
        {activeTab === 'products' && (
          <div className="bg-white rounded border border-brand-border p-6 space-y-6 shadow-sm">
            <div className="flex justify-between items-center pb-4 border-b border-brand-border">
              <div>
                <h3 className="font-serif text-xl font-semibold text-brand-dark">Catalogue & Stock Management</h3>
                <p className="text-xs text-brand-muted">Manage 925 sterling silver purity tags, 18k micron platings, and stock.</p>
              </div>
              <button 
                onClick={() => alert('New Luxury Product Creator opened')}
                className="flex items-center gap-1.5 bg-brand-primary hover:bg-brand-accent text-white px-3.5 py-2 rounded text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Creation</span>
              </button>
            </div>

            <div className="space-y-3">
              {[
                { title: 'Imperial Solitaire Signet Ring', sku: 'AUR-M-1001', stock: 15, price: 4499, metal: '925 Silver + 18k Gold' },
                { title: 'Eternal Halo Pavé Solitaire Ring', sku: 'AUR-W-1002', stock: 20, price: 4999, metal: '925 Silver + Rose Gold' },
                { title: 'Celeste Dainty Diamond Mangalsutra', sku: 'AUR-W-1003', stock: 3, price: 6499, metal: '925 Silver + Yellow Gold' },
                { title: 'Cuban Curb Handcrafted Chain', sku: 'AUR-M-1004', stock: 12, price: 5499, metal: '925 Silver + Rhodium White' }
              ].map((p, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 rounded border border-brand-border bg-brand-sand/10 text-xs">
                  <div>
                    <h4 className="font-semibold text-brand-dark">{p.title}</h4>
                    <span className="text-brand-muted text-[11px]">SKU: {p.sku} • {p.metal}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="font-serif font-bold text-brand-dark">₹{p.price.toLocaleString()}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${p.stock <= 5 ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'}`}>
                      {p.stock} in stock
                    </span>
                    <button 
                      onClick={() => alert(`Edit SKU ${p.sku}`)}
                      className="p-1 hover:text-brand-accent"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;
