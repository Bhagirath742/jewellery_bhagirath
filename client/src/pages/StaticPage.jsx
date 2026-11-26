import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, RefreshCw, Award, HeartHandshake } from 'lucide-react';

export const StaticPage = ({ type = 'warranty' }) => {
  const contentMap = {
    warranty: {
      title: 'Lifetime Replating Warranty & Authenticity Promise',
      subtitle: 'Heirloom endurance crafted to last generations without fading into obscurity.',
      body: (
        <div className="space-y-4 text-xs text-brand-muted leading-relaxed">
          <p>
            At <strong>AURA & CO.</strong>, we reject fast-fashion jewellery designed to tarnish and be discarded. Every piece in our silver fine jewellery series is crafted from solid, hallmarked <strong>925 Sterling Silver</strong> and fortified with an ultra-thick <strong>18K micron gold finish</strong> (over 10 times the industry standard flash plating).
          </p>
          <h4 className="font-serif text-base font-semibold text-brand-dark pt-2">What Does Lifetime Replating Cover?</h4>
          <p>
            Natural wear from air exposure and skin contact will occur over years. Whenever your piece loses its bright showroom radiance, you can send it back to our Gurgaon workshop. Our artisans will:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Perform complete sonic cleaning to remove microscopic dirt and oils.</li>
            <li>Re-electroplate the piece with fresh 18K yellow gold, rose gold, or rhodium white.</li>
            <li>Re-check gemstone prong tightness and safety clasp security.</li>
            <li>Ship it back in a fresh luxury pouch—all at <strong>zero artisan labor charge</strong>.</li>
          </ul>
        </div>
      )
    },
    returns: {
      title: '15-Day Exchange & Ring Size Replacements',
      subtitle: 'Complete peace of mind with doorstep insured pickup.',
      body: (
        <div className="space-y-4 text-xs text-brand-muted leading-relaxed">
          <p>
            We understand that jewellery is deeply personal and ring sizing must be exact. If your ring, bangle, or chain does not fit with absolute comfort, you are entitled to a complimentary size exchange within 15 days of delivery.
          </p>
          <h4 className="font-serif text-base font-semibold text-brand-dark pt-2">Eligibility Criteria:</h4>
          <ul className="list-disc pl-5 space-y-1">
            <li>The security barcode seal and BIS Hallmark authenticity certificate must be intact.</li>
            <li>Piece must be unworn and in original velvet case packaging.</li>
            <li>Custom personalized engraved orders can be resized but cannot be refunded in cash.</li>
          </ul>
        </div>
      )
    }
  };

  const current = contentMap[type] || contentMap.warranty;

  return (
    <div className="min-h-screen bg-brand-cream py-12 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 sm:p-12 rounded border border-brand-border shadow-sm space-y-6">
          <div className="text-center space-y-2 border-b border-brand-border pb-6">
            <span className="text-xs uppercase tracking-luxury text-brand-accent font-semibold">Official Policy</span>
            <h1 className="font-serif text-3xl text-brand-dark">{current.title}</h1>
            <p className="text-xs text-brand-muted max-w-lg mx-auto">{current.subtitle}</p>
          </div>
          {current.body}
          <div className="pt-6 border-t border-brand-border flex justify-between items-center text-xs">
            <Link to="/support" className="text-brand-accent hover:underline font-semibold">
              ← Contact Support Concierge
            </Link>
            <Link to="/collections/all" className="bg-brand-primary text-white px-4 py-2 rounded uppercase tracking-wider font-semibold hover:bg-brand-accent">
              Explore Collections
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaticPage;
