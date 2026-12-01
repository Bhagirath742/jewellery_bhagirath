import React, { useState, useEffect } from 'react';
import { ChevronRight, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { useSelector } from 'react-redux';

const defaultOffers = [
  { text: '✨ Exclusive: Buy Any 2 Heirloom Pieces – Get 10% OFF Automatically', code: 'AURA10' },
  { text: '🛡️ Lifetime Replating & Authentic 925 BIS Hallmarking Warranty on all designs', code: 'LIFETIME' },
  { text: '✈️ Complimentary Insured Express Delivery across India & Global Fast Shipping', code: 'FREESHIP' }
];

export const AnnouncementBar = () => {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % defaultOffers.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-brand-primary text-brand-sand text-[11px] md:text-xs py-2 px-4 transition-all duration-500 font-medium tracking-luxury border-b border-brand-accent/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="hidden md:flex items-center space-x-2 text-brand-accent text-[10px]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>BIS HALLMARKED 925 SILVER</span>
        </div>

        <div className="w-full md:w-auto text-center min-h-[20px] flex items-center justify-center">
          <p className="animate-fade-in transition-all duration-300 font-light leading-snug flex items-center justify-center gap-1.5">
            {defaultOffers[currentIdx].text}
          </p>
        </div>

        <div className="hidden md:flex items-center space-x-3 text-[10px] text-brand-sand/80">
          <span className="cursor-pointer hover:text-brand-accent transition-colors">TRACK ORDER</span>
          <span>|</span>
          <span className="cursor-pointer hover:text-brand-accent transition-colors">BESPOKE CONCIERGE</span>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;
