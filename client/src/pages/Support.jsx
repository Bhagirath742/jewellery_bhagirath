import React, { useState } from 'react';
import { 
  HelpCircle, MessageCircle, Phone, Mail, FileText, 
  ChevronDown, CheckCircle2, Send, MapPin 
} from 'lucide-react';

export const Support = () => {
  const [activeFaq, setActiveFaq] = useState(0);
  const [ticketSubmitted, setTicketSubmitted] = useState(null);

  const [ticketForm, setTicketForm] = useState({
    name: '',
    email: '',
    phone: '',
    orderNumber: '',
    issueType: 'Size Exchange',
    message: ''
  });

  const faqs = [
    {
      q: 'How does the Lifetime Replating Warranty work?',
      a: 'Every piece created in 925 Sterling Silver with our 18K micron gold finish is entitled to complimentary lifetime replating. Whenever natural wear dulls the finish, simply courier your piece with its authenticity card to our Gurugram atelier. We re-coat and polish it to showroom standard with zero labor cost.'
    },
    {
      q: 'What is your ring size exchange policy?',
      a: 'We provide a complimentary 15-day size exchange. If your ring is too loose or snug, keep the tamper tag intact, raise a quick ticket here, and our insured courier partner BlueDart will pick up the item from your doorstep.'
    },
    {
      q: 'How are packages insured during transit?',
      a: 'All shipments are 100% insured against transit theft or damage, packaged in discreet non-branded outer cartons with security tamper tape, and delivered with one-time password (OTP) verification.'
    },
    {
      q: 'Are your diamonds and precious gemstones certified?',
      a: 'Yes. All lab diamonds and gemstones come accompanied by an authentic digital & physical laboratory grading certificate detailing 4Cs (Carat, Clarity, Cut, Color).'
    }
  ];

  const handleTicketSubmit = (e) => {
    e.preventDefault();
    const id = `TCK-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketSubmitted({ id, ...ticketForm });
  };

  return (
    <div className="min-h-screen bg-brand-cream py-12 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Support Header */}
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-luxury text-brand-accent font-semibold">Client Concierge</span>
          <h1 className="font-serif text-3xl sm:text-4xl text-brand-dark">How May We Assist You?</h1>
          <p className="text-xs text-brand-muted max-w-md mx-auto">
            Our dedicated jewellery specialists are available 7 days a week to assist with size exchanges, care, and custom orders.
          </p>
        </div>

        {/* 3 Quick Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            onClick={() => window.open('https://wa.me/919876543210', '_blank')}
            className="bg-white p-6 rounded border border-brand-border text-center space-y-2 cursor-pointer hover:shadow-md transition-all"
          >
            <MessageCircle className="w-8 h-8 text-emerald-600 mx-auto" />
            <h4 className="font-serif text-base font-semibold text-brand-dark">WhatsApp Concierge</h4>
            <p className="text-xs text-brand-muted">Instant response from master jewellers</p>
            <span className="text-xs text-emerald-700 font-medium block pt-1">+91 98765 43210</span>
          </div>

          <div className="bg-white p-6 rounded border border-brand-border text-center space-y-2">
            <Phone className="w-8 h-8 text-brand-accent mx-auto" />
            <h4 className="font-serif text-base font-semibold text-brand-dark">Direct Boutique Call</h4>
            <p className="text-xs text-brand-muted">Mon - Sat: 10:00 AM - 8:00 PM IST</p>
            <span className="text-xs text-brand-dark font-medium block pt-1">1800-AURA-JEWEL</span>
          </div>

          <div className="bg-white p-6 rounded border border-brand-border text-center space-y-2">
            <Mail className="w-8 h-8 text-brand-accent mx-auto" />
            <h4 className="font-serif text-base font-semibold text-brand-dark">Email Inquiries</h4>
            <p className="text-xs text-brand-muted">Written assistance & CAD requests</p>
            <span className="text-xs text-brand-dark font-medium block pt-1">concierge@aurajewels.com</span>
          </div>
        </div>

        {/* Raise a Support Ticket Form */}
        <div className="bg-white rounded border border-brand-border p-8 shadow-sm">
          <h3 className="font-serif text-xl font-semibold text-brand-dark mb-4 pb-2 border-b border-brand-border">
            Raise a Concierge Ticket (Returns, Exchanges, Replating)
          </h3>

          {ticketSubmitted ? (
            <div className="bg-emerald-50 text-emerald-800 p-6 rounded text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-600" />
              <h4 className="font-serif text-lg font-bold">Ticket Created Successfully</h4>
              <p className="text-xs">
                Your ticket ID is <strong>{ticketSubmitted.id}</strong>. A courier pickup or specialist response will reach you within 4-6 hours.
              </p>
              <button 
                onClick={() => setTicketSubmitted(null)}
                className="text-xs font-semibold text-brand-accent underline"
              >
                Raise another query
              </button>
            </div>
          ) : (
            <form onSubmit={handleTicketSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-brand-dark font-medium mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={ticketForm.name}
                    onChange={(e) => setTicketForm({ ...ticketForm, name: e.target.value })}
                    className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                  />
                </div>
                <div>
                  <label className="block text-brand-dark font-medium mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={ticketForm.email}
                    onChange={(e) => setTicketForm({ ...ticketForm, email: e.target.value })}
                    className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                  />
                </div>
                <div>
                  <label className="block text-brand-dark font-medium mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={ticketForm.phone}
                    onChange={(e) => setTicketForm({ ...ticketForm, phone: e.target.value })}
                    className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                  />
                </div>
                <div>
                  <label className="block text-brand-dark font-medium mb-1">Order Reference ID (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. AUR-2611-8921"
                    value={ticketForm.orderNumber}
                    onChange={(e) => setTicketForm({ ...ticketForm, orderNumber: e.target.value })}
                    className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 uppercase focus:border-brand-accent"
                  />
                </div>
              </div>

              <div className="text-xs">
                <label className="block text-brand-dark font-medium mb-1">Select Issue Category</label>
                <select
                  value={ticketForm.issueType}
                  onChange={(e) => setTicketForm({ ...ticketForm, issueType: e.target.value })}
                  className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                >
                  <option value="Size Exchange">Ring Size / Bracelet Exchange</option>
                  <option value="Warranty & Replating">Free Lifetime Replating Request</option>
                  <option value="Delivery Tracking">Courier Delivery Inquiry</option>
                  <option value="Damaged Item">Damaged in Transit / Inspection</option>
                  <option value="Customization Query">Custom Design CAD Revision</option>
                </select>
              </div>

              <div className="text-xs">
                <label className="block text-brand-dark font-medium mb-1">Message Details</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Please describe how we can assist you..."
                  value={ticketForm.message}
                  onChange={(e) => setTicketForm({ ...ticketForm, message: e.target.value })}
                  className="w-full bg-brand-sand/40 border border-brand-border rounded p-2.5 focus:border-brand-accent"
                />
              </div>

              <button
                type="submit"
                className="py-3 px-6 bg-brand-primary hover:bg-brand-accent text-white text-xs font-semibold uppercase tracking-luxury rounded transition-all flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Ticket</span>
              </button>
            </form>
          )}
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          <div className="text-center">
            <h3 className="font-serif text-2xl text-brand-dark">Frequently Asked Questions</h3>
            <p className="text-xs text-brand-muted mt-1">Care standards, hallmarking, and exchange procedures.</p>
          </div>

          <div className="space-y-3 pt-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="bg-white rounded border border-brand-border overflow-hidden transition-all"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full p-4 text-left flex justify-between items-center text-xs font-semibold text-brand-dark hover:text-brand-accent transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {activeFaq === idx && (
                  <div className="px-4 pb-4 text-xs text-brand-muted leading-relaxed border-t border-brand-sand pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Support;
