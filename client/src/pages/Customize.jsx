import React, { useState } from 'react';
import { 
  Sparkles, Upload, CheckCircle2, ShieldCheck, 
  HelpCircle, Image as ImageIcon, ArrowRight, Clock 
} from 'lucide-react';
import { useSelector } from 'react-redux';

export const Customize = () => {
  const { user } = useSelector(state => state.auth);

  const [submittedRequest, setSubmittedRequest] = useState(null);
  const [hasPhoto, setHasPhoto] = useState(true);
  const [photoPreview, setPhotoPreview] = useState('https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80');
  const [referenceLink, setReferenceLink] = useState('');

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    gender: 'women',
    productType: 'Engagement Ring',
    budgetRange: '₹5,000 - ₹15,000',
    metalPreference: '925 Sterling Silver with 18k Micron Gold',
    stonePreference: 'VVS1 Lab Diamond / Moissanite',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const reqId = `BESPOKE-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRequest({
      requestId: reqId,
      status: 'New',
      ...formData,
      referencePhoto: photoPreview,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    });
  };

  if (submittedRequest) {
    return (
      <div className="min-h-screen bg-brand-cream py-16 px-4">
        <div className="max-w-xl mx-auto bg-white p-8 rounded border border-brand-border shadow-xl text-center space-y-6">
          <div className="w-16 h-16 bg-brand-sand rounded-full flex items-center justify-center mx-auto text-brand-accent">
            <Sparkles className="w-8 h-8" />
          </div>

          <div>
            <span className="text-xs uppercase tracking-luxury text-brand-accent font-semibold">Atelier Request Received</span>
            <h1 className="font-serif text-3xl text-brand-dark mt-1">Your Vision is in Master Hands</h1>
            <p className="text-xs text-brand-muted mt-2 leading-relaxed">
              Our lead jewellery artisan has received your custom inquiry. We will contact you via WhatsApp and email within 12 hours with 3D CAD renders and gemstone specifications.
            </p>
          </div>

          <div className="bg-brand-sand p-4 rounded text-xs space-y-2 text-left border border-brand-border">
            <div className="flex justify-between border-b border-brand-border/60 pb-2">
              <span className="text-brand-muted">Bespoke Request ID:</span>
              <strong className="text-brand-dark">{submittedRequest.requestId}</strong>
            </div>
            <div className="flex justify-between border-b border-brand-border/60 pb-2">
              <span className="text-brand-muted">Design Type:</span>
              <strong className="text-brand-dark">{submittedRequest.productType} ({submittedRequest.gender})</strong>
            </div>
            <div className="flex justify-between border-b border-brand-border/60 pb-2">
              <span className="text-brand-muted">Estimated Budget:</span>
              <strong className="text-brand-dark">{submittedRequest.budgetRange}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-brand-muted">Initial Status:</span>
              <span className="text-emerald-700 font-semibold">{submittedRequest.status}</span>
            </div>
          </div>

          <button
            onClick={() => setSubmittedRequest(null)}
            className="w-full py-3 bg-brand-primary text-white text-xs font-semibold uppercase tracking-luxury rounded hover:bg-brand-accent transition-colors"
          >
            Submit Another Custom Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-cream py-12 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 bg-brand-sand px-3 py-1 rounded-full text-[11px] text-brand-accent uppercase tracking-luxury font-semibold border border-brand-border">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Bespoke Atelier</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-brand-dark">Customize Your Heirloom Jewellery</h1>
          <p className="text-xs text-brand-muted max-w-xl mx-auto leading-relaxed">
            From sketch to eternal creation: whether recreating a vintage family heirloom, designing a personalized engagement ring, or creating a bespoke diamond pendant.
          </p>
        </div>

        {/* 3 Pillar Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-5 rounded border border-brand-border text-center space-y-2">
            <span className="w-8 h-8 rounded-full bg-brand-sand text-brand-accent flex items-center justify-center mx-auto text-xs font-bold">1</span>
            <h4 className="font-serif text-sm font-semibold text-brand-dark">Share Concept or Photo</h4>
            <p className="text-[11px] text-brand-muted">Upload a photo, screenshot, or describe your personal gemstone & metal ideas.</p>
          </div>
          <div className="bg-white p-5 rounded border border-brand-border text-center space-y-2">
            <span className="w-8 h-8 rounded-full bg-brand-sand text-brand-accent flex items-center justify-center mx-auto text-xs font-bold">2</span>
            <h4 className="font-serif text-sm font-semibold text-brand-dark">3D CAD & Exact Quotation</h4>
            <p className="text-[11px] text-brand-muted">Our master artisans craft a 3D digital model and quotation before crafting.</p>
          </div>
          <div className="bg-white p-5 rounded border border-brand-border text-center space-y-2">
            <span className="w-8 h-8 rounded-full bg-brand-sand text-brand-accent flex items-center justify-center mx-auto text-xs font-bold">3</span>
            <h4 className="font-serif text-sm font-semibold text-brand-dark">Handcrafted & Hallmarked</h4>
            <p className="text-[11px] text-brand-muted">Delivered in luxury insured packaging with lifetime replating warranty.</p>
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded border border-brand-border p-6 sm:p-10 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Step 1: Contact Details */}
            <div className="space-y-4">
              <h3 className="font-serif text-base font-semibold text-brand-dark border-b border-brand-border pb-2">
                1. Your Contact Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block text-brand-dark font-medium mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ananya Roy"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                  />
                </div>
                <div>
                  <label className="block text-brand-dark font-medium mb-1">WhatsApp / Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                  />
                </div>
                <div>
                  <label className="block text-brand-dark font-medium mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="ananya@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Piece Specifications */}
            <div className="space-y-4">
              <h3 className="font-serif text-base font-semibold text-brand-dark border-b border-brand-border pb-2">
                2. Jewellery Preferences
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block text-brand-dark font-medium mb-1">Target Recipient</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                  >
                    <option value="women">Women</option>
                    <option value="men">Men</option>
                    <option value="unisex">Unisex</option>
                    <option value="kids">Kids</option>
                  </select>
                </div>
                <div>
                  <label className="block text-brand-dark font-medium mb-1">Piece Type</label>
                  <select
                    value={formData.productType}
                    onChange={(e) => setFormData({ ...formData, productType: e.target.value })}
                    className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                  >
                    <option value="Engagement Ring">Ring / Solitaire</option>
                    <option value="Necklace / Choker">Necklace / Choker</option>
                    <option value="Modern Mangalsutra">Modern Mangalsutra</option>
                    <option value="Diamond Bracelet / Tennis">Bracelet / Kada</option>
                    <option value="Artisan Pendant">Pendant / Locket</option>
                    <option value="Earrings / Studs">Earrings / Studs</option>
                    <option value="Men Signet / Chain">Men's Signet or Chain</option>
                  </select>
                </div>
                <div>
                  <label className="block text-brand-dark font-medium mb-1">Target Budget Range</label>
                  <select
                    value={formData.budgetRange}
                    onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                    className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                  >
                    <option value="Under ₹5,000">Under ₹5,000</option>
                    <option value="₹5,000 - ₹15,000">₹5,000 - ₹15,000</option>
                    <option value="₹15,000 - ₹35,000">₹15,000 - ₹35,000</option>
                    <option value="₹35,000 - ₹75,000">₹35,000 - ₹75,000</option>
                    <option value="Above ₹75,000 (Fine Gold/Diamonds)">Above ₹75,000 (Fine Gold/Diamonds)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-brand-dark font-medium mb-1">Metal & Purity Preference</label>
                  <select
                    value={formData.metalPreference}
                    onChange={(e) => setFormData({ ...formData, metalPreference: e.target.value })}
                    className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                  >
                    <option value="925 Sterling Silver with 18k Micron Gold">925 Sterling Silver + 18k Micron Gold</option>
                    <option value="Solid 14k Hallmarked Gold">Solid 14k Hallmarked Gold</option>
                    <option value="Solid 18k Hallmarked Gold">Solid 18k Hallmarked Gold</option>
                    <option value="Solid 950 Platinum">Solid 950 Platinum</option>
                  </select>
                </div>
                <div>
                  <label className="block text-brand-dark font-medium mb-1">Gemstone Preference</label>
                  <select
                    value={formData.stonePreference}
                    onChange={(e) => setFormData({ ...formData, stonePreference: e.target.value })}
                    className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                  >
                    <option value="VVS1 Lab Grown Diamonds">VVS1 Lab Grown Diamonds (Eco & Conflict-Free)</option>
                    <option value="5A Flawless Cubic Zirconia">5A Flawless Cubic Zirconia</option>
                    <option value="Natural Certified Diamond">Natural Certified Diamond</option>
                    <option value="Emerald / Ruby / Sapphire">Precious Color Gemstones (Emerald/Ruby/Sapphire)</option>
                    <option value="No Gemstones (Plain Metal Sculpted)">No Gemstones (Plain Metal Sculpted)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Step 3: Reference Photo & Description */}
            <div className="space-y-4">
              <h3 className="font-serif text-base font-semibold text-brand-dark border-b border-brand-border pb-2">
                3. Design Concept & Photos
              </h3>
              
              <div className="space-y-2">
                <label className="block text-xs font-medium text-brand-dark">Do you have a reference photo or sketch?</label>
                <div className="flex space-x-4 text-xs">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="hasPhoto"
                      checked={hasPhoto}
                      onChange={() => setHasPhoto(true)}
                      className="text-brand-accent focus:ring-0"
                    />
                    <span>Yes, I have an image or Pinterest link</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="hasPhoto"
                      checked={!hasPhoto}
                      onChange={() => setHasPhoto(false)}
                      className="text-brand-accent focus:ring-0"
                    />
                    <span>No, I will describe the idea in words</span>
                  </label>
                </div>
              </div>

              {hasPhoto && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  <div className="border-2 border-dashed border-brand-border rounded p-6 text-center bg-brand-sand/30">
                    <ImageIcon className="w-8 h-8 text-brand-accent mx-auto mb-2" />
                    <span className="text-xs font-medium text-brand-dark block">Reference Image Selected</span>
                    <span className="text-[10px] text-brand-muted">Supported: JPG, PNG, WEBP</span>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-dark mb-1">Or Paste Pinterest / Instagram Link</label>
                    <input
                      type="url"
                      placeholder="https://pinterest.com/pin/..."
                      value={referenceLink}
                      onChange={(e) => setReferenceLink(e.target.value)}
                      className="w-full text-xs bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-brand-dark mb-1">
                  Describe Your Vision & Specific Requests (Engravings, Dimensions, Ring Sizes)
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell our artisans about the occasion, preferred band width, prong style, stone shape (oval, cushion, emerald cut), etc."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full text-xs bg-brand-sand/40 border border-brand-border rounded p-3 focus:border-brand-accent"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-brand-primary hover:bg-brand-accent text-white text-xs font-semibold uppercase tracking-luxury rounded transition-all shadow-xl flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-brand-accent" />
              <span>Submit Bespoke Creation Request</span>
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Customize;
