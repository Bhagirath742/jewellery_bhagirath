import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../src/models/Product.js';
import Category from '../src/models/Category.js';
import SiteSettings from '../src/models/SiteSettings.js';

dotenv.config();

const categoriesData = [
  // Men Categories
  { name: 'Men Rings', slug: 'men-rings', gender: 'men', megaMenu: { menuGroup: 'men', showInMenu: true, isFeatured: true } },
  { name: 'Men Studs', slug: 'men-studs', gender: 'men', megaMenu: { menuGroup: 'men', showInMenu: true, isFeatured: false } },
  { name: 'Men Chains', slug: 'men-chains', gender: 'men', megaMenu: { menuGroup: 'men', showInMenu: true, isFeatured: true } },
  { name: 'Men Bracelets', slug: 'men-bracelets', gender: 'men', megaMenu: { menuGroup: 'men', showInMenu: true, isFeatured: true } },
  { name: 'Men Pendants', slug: 'men-pendants', gender: 'men', megaMenu: { menuGroup: 'men', showInMenu: true, isFeatured: false } },
  { name: 'Men Accessories', slug: 'men-accessories', gender: 'men', megaMenu: { menuGroup: 'men', showInMenu: true, isFeatured: false } },

  // Women Categories
  { name: 'Women Rings', slug: 'women-rings', gender: 'women', megaMenu: { menuGroup: 'women', showInMenu: true, isFeatured: true } },
  { name: 'Earrings', slug: 'women-earrings', gender: 'women', megaMenu: { menuGroup: 'women', showInMenu: true, isFeatured: true } },
  { name: 'Necklaces', slug: 'women-necklaces', gender: 'women', megaMenu: { menuGroup: 'women', showInMenu: true, isFeatured: true } },
  { name: 'Women Bracelets', slug: 'women-bracelets', gender: 'women', megaMenu: { menuGroup: 'women', showInMenu: true, isFeatured: false } },
  { name: 'Women Pendants', slug: 'women-pendants', gender: 'women', megaMenu: { menuGroup: 'women', showInMenu: true, isFeatured: true } },
  { name: 'Modern Mangalsutra', slug: 'women-mangalsutra', gender: 'women', megaMenu: { menuGroup: 'women', showInMenu: true, isFeatured: true } },
  { name: 'Anklets', slug: 'women-anklets', gender: 'women', megaMenu: { menuGroup: 'women', showInMenu: true, isFeatured: false } },

  // Kids Categories
  { name: 'Kids Nazariya & Bracelets', slug: 'kids-bracelets', gender: 'kids', megaMenu: { menuGroup: 'kids', showInMenu: true, isFeatured: true } },
  { name: 'Kids Earrings & Pendants', slug: 'kids-pendants', gender: 'kids', megaMenu: { menuGroup: 'kids', showInMenu: true, isFeatured: true } },

  // Featured
  { name: 'Solitaire Signature', slug: 'solitaire-signature', gender: 'all', megaMenu: { menuGroup: 'featured', showInMenu: true, isFeatured: true } }
];

const sampleImages = [
  'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1611591475850-8b1e4a66a1a4?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
];

export const generateSeedProducts = (savedCategories) => {
  const products = [];
  const titles = [
    { name: 'Imperial Solitaire Signet Ring', sub: 'Ring', gender: 'men', price: 4499, compare: 5999 },
    { name: 'Onyx Hexagon Cuff Bracelet', sub: 'Bracelet', gender: 'men', price: 3899, compare: 4999 },
    { name: 'Cuban Curb Handcrafted Chain', sub: 'Chain', gender: 'men', price: 5499, compare: 7499 },
    { name: 'Crown Bezel Diamond Studs', sub: 'Studs', gender: 'men', price: 2899, compare: 3999 },
    { name: 'Aura Vintage Shield Pendant', sub: 'Pendant', gender: 'men', price: 3299, compare: 4299 },
    { name: 'Artisan Roman Numerals Ring', sub: 'Ring', gender: 'men', price: 3499, compare: 4599 },
    { name: 'Bespoke Braided Leather Silver Cuff', sub: 'Bracelet', gender: 'men', price: 2999, compare: 3999 },
    { name: 'Minimalist Sleek Tie Clip & Cufflinks', sub: 'Accessories', gender: 'men', price: 4199, compare: 5499 },

    { name: 'Eternal Halo Pavé Solitaire Ring', sub: 'Ring', gender: 'women', price: 4999, compare: 6999 },
    { name: 'Cascade Pear Diamond Drop Earrings', sub: 'Earring', gender: 'women', price: 5899, compare: 7999 },
    { name: 'Celeste Dainty Diamond Mangalsutra', sub: 'Mangalsutra', gender: 'women', price: 6499, compare: 8999 },
    { name: 'Lumière Tennis Diamond Bracelet', sub: 'Bracelet', gender: 'women', price: 8999, compare: 12999 },
    { name: 'Royal Emerald Cut Heritage Pendant', sub: 'Pendant', gender: 'women', price: 4299, compare: 5799 },
    { name: 'Symphony Layered Choker Necklace', sub: 'Necklace', gender: 'women', price: 5299, compare: 6999 },
    { name: 'Gilded Moonstone Delicate Anklet', sub: 'Anklet', gender: 'women', price: 2499, compare: 3299 },
    { name: 'Elysian Eternity Diamond Band', sub: 'Ring', gender: 'women', price: 3799, compare: 4999 },
    { name: 'Flora Petite Huggie Hoops', sub: 'Earring', gender: 'women', price: 2699, compare: 3499 },
    { name: 'Nova Celestial Starburst Locket', sub: 'Pendant', gender: 'women', price: 3999, compare: 5299 },

    { name: 'Little Angel Protective Nazariya', sub: 'Bracelets', gender: 'kids', price: 1999, compare: 2499 },
    { name: 'Petite Enamel Butterfly Studs', sub: 'Earrings', gender: 'kids', price: 1799, compare: 2299 },
    { name: 'Starlight Silver Baby Bangle', sub: 'Bracelets', gender: 'kids', price: 2299, compare: 2999 },
    { name: 'Tiny Heart Custom Engraved Charm', sub: 'Pendants', gender: 'kids', price: 1899, compare: 2399 }
  ];

  // Repeat & adapt up to 40 items with rich variants
  for (let i = 0; i < 40; i++) {
    const template = titles[i % titles.length];
    const cat = savedCategories.find(c => c.gender === template.gender) || savedCategories[0];
    const uniqueNum = i + 1;
    const title = `${template.name} ${uniqueNum > titles.length ? `Vol. ${Math.floor(uniqueNum / titles.length) + 1}` : ''}`.trim();
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + `-${uniqueNum}`;

    products.push({
      title,
      slug,
      sku: `AUR-${template.gender.toUpperCase().substring(0, 1)}-${1000 + uniqueNum}`,
      shortDescription: `Handcrafted in hallmarked 925 Sterling Silver with luxurious 18K micron gold finish.`,
      description: `Elevate your timeless elegance with the ${title}. Every facet reflects our master jewellers' devotion to artisanal perfection. Designed for everyday heirloom endurance with lifetime replating warranty.`,
      gender: template.gender,
      category: cat._id,
      subCategory: template.sub,
      images: [
        { url: sampleImages[i % sampleImages.length], alt: `${title} Primary View` },
        { url: sampleImages[(i + 1) % sampleImages.length], alt: `${title} Secondary On-Model View` },
        { url: sampleImages[(i + 2) % sampleImages.length], alt: `${title} Macro Detail View` }
      ],
      price: template.price + (i * 50),
      compareAtPrice: template.compare + (i * 70),
      metal: '925 Sterling Silver',
      availablePlatings: ['Yellow Gold', 'Rose Gold', 'Rhodium White'],
      availableSizes: ['12', '14', '16', '18', '20', 'Adjustable'],
      variants: [
        { sku: `AUR-${1000 + uniqueNum}-YG`, metal: '925 Sterling Silver', plating: 'Yellow Gold', ringSize: '16', price: template.price, compareAtPrice: template.compare, stock: 15 },
        { sku: `AUR-${1000 + uniqueNum}-RG`, metal: '925 Sterling Silver', plating: 'Rose Gold', ringSize: '16', price: template.price, compareAtPrice: template.compare, stock: 12 },
        { sku: `AUR-${1000 + uniqueNum}-RW`, metal: '925 Sterling Silver', plating: 'Rhodium White', ringSize: '16', price: template.price, compareAtPrice: template.compare, stock: 8 }
      ],
      weightGrams: parseFloat((3.5 + (i * 0.2)).toFixed(2)),
      stoneDetails: {
        stoneType: 'Flawless 5A Cubic Zirconia / Lab Diamond',
        carat: `${(0.8 + (i * 0.05)).toFixed(2)} ct`,
        clarity: 'VVS1',
        color: 'D-E Ideal Cut'
      },
      stock: 25,
      isCustomEngravable: true,
      maxEngravingLength: 15,
      requiresPlatingWarrantyNotice: true,
      warrantyPeriod: 'Lifetime Replating Warranty',
      certification: 'BIS Hallmarked 925 Sterling Silver Authenticity Card',
      isFeatured: i % 3 === 0,
      isTopSeller: i % 4 === 0,
      isHotPick: i % 5 === 0,
      tags: ['Luxury', 'Handmade', 'Bespoke', template.sub, template.gender],
      ratingAverage: parseFloat((4.7 + ((i % 4) * 0.08)).toFixed(1)),
      reviewCount: 8 + (i * 3)
    });
  }

  return products;
};

const runSeed = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/custom_jewellery_db';
    await mongoose.connect(mongoUri);
    console.log('Seeding MongoDB database...');

    await Category.deleteMany({});
    await Product.deleteMany({});
    await SiteSettings.deleteMany({});

    const savedCategories = await Category.insertMany(categoriesData);
    console.log(`Saved ${savedCategories.length} categories.`);

    const products = generateSeedProducts(savedCategories);
    const savedProducts = await Product.insertMany(products);
    console.log(`Saved ${savedProducts.length} luxury products.`);

    await SiteSettings.create({});
    console.log('Saved Default Site Settings & Warranty Information.');

    console.log('Database Seeding Complete!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

if (process.argv[1].endsWith('seed.js')) {
  runSeed();
}
