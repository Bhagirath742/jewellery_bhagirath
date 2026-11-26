import React from 'react';
import { X, ShieldAlert, Sparkles, Check } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { closeWarrantyModal } from '../../store/slices/uiSlice';
import { addToCart } from '../../store/slices/cartSlice';

export const WarrantyModal = () => {
  const dispatch = useDispatch();
  const { isWarrantyModalOpen, pendingWarrantyProduct, activeLanguage } = useSelector(state => state.ui);

  if (!isWarrantyModalOpen || !pendingWarrantyProduct) return null;

  const handleAcceptAndAdd = () => {
    dispatch(addToCart({
      product: pendingWarrantyProduct.product,
      variant: pendingWarrantyProduct.variant,
      quantity: pendingWarrantyProduct.quantity,
      engravingText: pendingWarrantyProduct.engravingText,
      warrantyAccepted: true
    }));
    dispatch(closeWarrantyModal());
  };

  const isHindi = activeLanguage === 'hi';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-brand-cream border border-brand-border rounded-lg max-w-md w-full p-6 shadow-2xl relative text-brand-dark">
        <button
          onClick={() => dispatch(closeWarrantyModal())}
          className="absolute top-4 right-4 text-brand-muted hover:text-brand-dark"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4 text-brand-accent">
          <ShieldAlert className="w-7 h-7" />
          <h3 className="font-serif text-lg font-bold">
            {isHindi ? 'लाइफटाइम रिप्लेटिंग और देखभाल नीति' : 'Lifetime Replating & Care Policy'}
          </h3>
        </div>

        <div className="text-xs text-brand-muted leading-relaxed space-y-3 mb-6 bg-white p-4 rounded border border-brand-border/60">
          <p>
            {isHindi 
              ? 'यह आभूषण 925 स्टर्लिंग सिल्वर और 18k माइक्रोन गोल्ड प्लेटिंग के साथ तैयार किया गया है। इसकी चमक लंबे समय तक बनाए रखने के लिए इसे परफ्यूम, पानी और कठोर रसायनों से दूर रखें।'
              : 'This exquisite piece is handcrafted in pure 925 Sterling Silver with an authentic 18K micron gold finish. To preserve its lustrous glow across generations, store away from moisture, alcohol perfumes, and heavy chemicals.'
            }
          </p>
          <div className="flex items-center text-brand-accent font-medium space-x-2">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>
              {isHindi 
                ? 'मुफ्त लाइफटाइम रिप्लेटिंग वारंटी शामिल है।'
                : 'Complimentary Lifetime Replating Warranty included with authentic certificate.'}
            </span>
          </div>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={() => dispatch(closeWarrantyModal())}
            className="flex-1 py-2.5 px-4 text-xs font-semibold rounded border border-brand-border hover:bg-brand-sand transition-colors"
          >
            {isHindi ? 'रद्द करें' : 'Cancel'}
          </button>
          <button
            onClick={handleAcceptAndAdd}
            className="flex-1 py-2.5 px-4 text-xs font-semibold rounded bg-brand-primary text-white hover:bg-brand-accent transition-colors tracking-wide flex items-center justify-center space-x-1"
          >
            <Check className="w-4 h-4" />
            <span>{isHindi ? 'स्वीकार करें और जोड़ें' : 'Accept & Add to Bag'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default WarrantyModal;
