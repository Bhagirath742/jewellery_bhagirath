import mongoose from 'mongoose';

const AnnouncementMessageSchema = new mongoose.Schema({
  text: { type: String, required: true },
  link: { type: String, default: '/collections/all' }
}, { _id: false });

const CurrencyRateSchema = new mongoose.Schema({
  code: { type: String, required: true },
  symbol: { type: String, required: true },
  exchangeRate: { type: Number, required: true },
  isDefault: { type: Boolean, default: false }
}, { _id: false });

const SiteSettingsSchema = new mongoose.Schema({
  brandName: { type: String, default: 'AURA & CO. Bespoke Jewels' },
  tagline: { type: String, default: 'Pure Handcrafted Luxury & Custom Heirloom Jewellery' },
  logo: { type: String, default: '/brand-logo.svg' },
  contactEmail: { type: String, default: 'concierge@aurajewels.com' },
  phone: { type: String, default: '+91 98765 43210' },
  whatsappNumber: { type: String, default: '919876543210' },
  gstin: { type: String, default: '07AAAAA0000A1Z5' },
  address: { type: String, default: '42, Heritage Jewel Boulevard, DLF Phase 5, Gurugram, India' },
  
  announcementBar: {
    isActive: { type: Boolean, default: true },
    messages: {
      type: [AnnouncementMessageSchema],
      default: () => [
        { text: 'Buy Any 2 Handcrafted Pieces – Get 10% OFF Automatically', link: '/collections/all' },
        { text: 'Complimentary Insured Express Delivery across India', link: '/support/shipping' },
        { text: 'Lifetime Replating & Authentic Hallmarked Certification Included', link: '/support/warranty' }
      ]
    },
    rotationSpeedMs: { type: Number, default: 4000 }
  },

  warrantyNoticeContent: {
    en: {
      title: { type: String, default: 'Lifetime Replating & Care Policy' },
      body: { type: String, default: 'Every plated piece is crafted in 925 Sterling Silver with 18k micron gold coating. To maintain brilliance, keep away from perfume and moisture. Complimentary lifetime replating is guaranteed upon presenting your authenticity card.' }
    },
    hi: {
      title: { type: String, default: 'लाइफटाइम रिप्लेटिंग और देखभाल नीति' },
      body: { type: String, default: 'हमारे सभी आभूषण 925 स्टर्लिंग सिल्वर और 18k माइक्रोन गोल्ड प्लेटिंग के साथ तैयार किए जाते हैं। चमक बनाए रखने के लिए परफ्यूम और पानी से दूर रखें। लाइफटाइम फ्री रिप्लेटिंग की सुविधा उपलब्ध है।' }
    }
  },

  currencies: {
    type: [CurrencyRateSchema],
    default: () => [
      { code: 'INR', symbol: '₹', exchangeRate: 1, isDefault: true },
      { code: 'USD', symbol: '$', exchangeRate: 0.012, isDefault: false },
      { code: 'AED', symbol: 'AED ', exchangeRate: 0.044, isDefault: false },
      { code: 'GBP', symbol: '£', exchangeRate: 0.0095, isDefault: false }
    ]
  },

  socialProofEnabled: { type: Boolean, default: true },
  lowStockAlertThreshold: { type: Number, default: 5 }
}, { timestamps: true });

export default mongoose.model('SiteSettings', SiteSettingsSchema);
