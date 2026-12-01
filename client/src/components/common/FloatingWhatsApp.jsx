import React from 'react';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp = ({ phoneNumber = "919876543210" }) => {
  const handleClick = () => {
    const text = encodeURIComponent("Hello Aura & Co. Concierge! I'm interested in crafting a custom jewellery piece / inquiry on designs.");
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 bg-[#25D366] text-white p-3 sm:p-3.5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
      title="Ask Jewellery Specialist on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 fill-current" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 text-xs font-semibold px-0 group-hover:px-2">
        Chat with Expert
      </span>
    </button>
  );
};

export default FloatingWhatsApp;
