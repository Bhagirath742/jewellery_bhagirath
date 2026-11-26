import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube, ShieldCheck, RefreshCw, Award } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-primary text-brand-sand pt-16 pb-8 border-t border-brand-accent/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Value Propositions / Trust Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-brand-sand/10 text-center">
          <div className="flex flex-col items-center">
            <Award className="w-8 h-8 text-brand-accent mb-2" />
            <h4 className="font-serif text-sm font-semibold tracking-wide">925 BIS Hallmarked</h4>
            <p className="text-[11px] text-brand-sand/60 mt-1">100% Certified Authentic Sterling Silver & Gold</p>
          </div>
          <div className="flex flex-col items-center">
            <RefreshCw className="w-8 h-8 text-brand-accent mb-2" />
            <h4 className="font-serif text-sm font-semibold tracking-wide">Lifetime Replating</h4>
            <p className="text-[11px] text-brand-sand/60 mt-1">Heirloom durability with free replating guarantee</p>
          </div>
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-8 h-8 text-brand-accent mb-2" />
            <h4 className="font-serif text-sm font-semibold tracking-wide">Insured Shipping</h4>
            <p className="text-[11px] text-brand-sand/60 mt-1">Tamper-evident luxury packaging delivered safely</p>
          </div>
          <div className="flex flex-col items-center">
            <MapPin className="w-8 h-8 text-brand-accent mb-2" />
            <h4 className="font-serif text-sm font-semibold tracking-wide">Handcrafted in India</h4>
            <p className="text-[11px] text-brand-sand/60 mt-1">Preserving generations of artisanal perfection</p>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 py-12">
          
          {/* Brand & Newsletter Column */}
          <div className="md:col-span-2 space-y-4">
            <img src="/brand-logo.svg" alt="AURA & CO." className="h-10 w-auto filter invert brightness-200" />
            <p className="text-xs text-brand-sand/70 leading-relaxed font-light max-w-sm">
              Aura & Co. creates bespoke, enduring jewellery designed to be treasured across lifetimes. Every piece reflects master artisanry, hallmarked silver purity, and authentic gemstones.
            </p>
            <div className="pt-2">
              <h5 className="font-serif text-sm tracking-wide text-brand-accent mb-2">Join the Inner Circle</h5>
              <div className="flex max-w-sm">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="bg-brand-dark text-xs text-brand-sand px-3 py-2.5 rounded-l border border-brand-sand/20 focus:outline-none focus:border-brand-accent w-full"
                />
                <button className="bg-brand-accent hover:bg-brand-accentHover text-brand-dark px-4 py-2.5 text-xs font-semibold rounded-r tracking-wider uppercase transition-colors">
                  SUBSCRIBE
                </button>
              </div>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h5 className="font-serif text-sm tracking-luxury uppercase text-brand-accent mb-3">Shop Collections</h5>
            <ul className="space-y-2 text-xs text-brand-sand/70 font-light">
              <li><Link to="/collections/women-rings" className="hover:text-brand-accent transition-colors">Solitaire Rings</Link></li>
              <li><Link to="/collections/women-earrings" className="hover:text-brand-accent transition-colors">Diamond Earrings</Link></li>
              <li><Link to="/collections/men" className="hover:text-brand-accent transition-colors">Men's Signets & Chains</Link></li>
              <li><Link to="/collections/women-mangalsutra" className="hover:text-brand-accent transition-colors">Modern Mangalsutras</Link></li>
              <li><Link to="/customize" className="hover:text-brand-accent transition-colors text-brand-accent">Custom Bespoke Design</Link></li>
            </ul>
          </div>

          {/* Client Concierge / Help */}
          <div>
            <h5 className="font-serif text-sm tracking-luxury uppercase text-brand-accent mb-3">Concierge & Help</h5>
            <ul className="space-y-2 text-xs text-brand-sand/70 font-light">
              <li><Link to="/track-order" className="hover:text-brand-accent transition-colors">Track Your Order</Link></li>
              <li><Link to="/support/returns" className="hover:text-brand-accent transition-colors">Returns & Exchange</Link></li>
              <li><Link to="/support/ring-size" className="hover:text-brand-accent transition-colors">Ring Size Exchange Guide</Link></li>
              <li><Link to="/support/warranty" className="hover:text-brand-accent transition-colors">Lifetime Replating Policy</Link></li>
              <li><Link to="/support/faq" className="hover:text-brand-accent transition-colors">Care Instructions & FAQ</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h5 className="font-serif text-sm tracking-luxury uppercase text-brand-accent mb-3">Bespoke Boutique</h5>
            <div className="space-y-2.5 text-xs text-brand-sand/70 font-light">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                <span>42, Heritage Jewel Boulevard, DLF Phase 5, Gurugram, India</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-accent shrink-0" />
                <span>+91 98765 43210</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-accent shrink-0" />
                <span>concierge@aurajewels.com</span>
              </p>
              <p className="text-[11px] text-brand-sand/50 pt-1">
                GSTIN: 07AAAAA0000A1Z5
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="border-t border-brand-sand/10 pt-6 flex flex-col md:flex-row items-center justify-between text-[11px] text-brand-sand/50 space-y-3 md:space-y-0">
          <div>
            © {new Date().getFullYear()} AURA & CO. JEWELLERY PRIVATE LIMITED. ALL RIGHTS RESERVED.
          </div>
          <div className="flex space-x-4">
            <Link to="/legal/privacy" className="hover:text-brand-sand transition-colors">Privacy Policy</Link>
            <Link to="/legal/terms" className="hover:text-brand-sand transition-colors">Terms of Service</Link>
            <Link to="/legal/shipping" className="hover:text-brand-sand transition-colors">Shipping & Customs</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
