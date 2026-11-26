import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AnnouncementBar from './components/common/AnnouncementBar';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import FloatingWhatsApp from './components/common/FloatingWhatsApp';
import WarrantyModal from './components/common/WarrantyModal';
import CartDrawer from './components/cart/CartDrawer';

import Home from './pages/Home';
import Collection from './pages/Collection';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Account from './pages/Account';
import TrackOrder from './pages/TrackOrder';
import Customize from './pages/Customize';
import Support from './pages/Support';
import Blogs from './pages/Blogs';
import StaticPage from './pages/StaticPage';
import AdminDashboard from './pages/AdminDashboard';

const sampleProducts = [
  {
    _id: 'prod-1',
    title: 'Imperial Solitaire Signet Ring',
    slug: 'imperial-solitaire-signet-ring',
    sku: 'AUR-M-1001',
    gender: 'men',
    subCategory: 'Ring',
    price: 4499,
    compareAtPrice: 5999,
    images: [
      { url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80', alt: 'Imperial Solitaire Signet Ring' },
      { url: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80', alt: 'Signet On Hand' }
    ],
    metal: '925 Sterling Silver',
    availablePlatings: ['Yellow Gold', 'Rose Gold', 'Rhodium White'],
    availableSizes: ['14', '16', '18', '20'],
    isCustomEngravable: true,
    requiresPlatingWarrantyNotice: true,
    isTopSeller: true,
    isFeatured: true,
    reviewCount: 38,
    stock: 15
  },
  {
    _id: 'prod-2',
    title: 'Eternal Halo Pavé Solitaire Ring',
    slug: 'eternal-halo-pave-solitaire-ring',
    sku: 'AUR-W-1002',
    gender: 'women',
    subCategory: 'Ring',
    price: 4999,
    compareAtPrice: 6999,
    images: [
      { url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80', alt: 'Eternal Halo Solitaire' },
      { url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80', alt: 'Halo View' }
    ],
    metal: '925 Sterling Silver',
    availablePlatings: ['Yellow Gold', 'Rose Gold', 'Rhodium White'],
    availableSizes: ['12', '14', '16'],
    isCustomEngravable: true,
    requiresPlatingWarrantyNotice: true,
    isTopSeller: true,
    isFeatured: true,
    reviewCount: 52,
    stock: 20
  },
  {
    _id: 'prod-3',
    title: 'Celeste Dainty Diamond Mangalsutra',
    slug: 'celeste-dainty-diamond-mangalsutra',
    sku: 'AUR-W-1003',
    gender: 'women',
    subCategory: 'Mangalsutra',
    price: 6499,
    compareAtPrice: 8999,
    images: [
      { url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80', alt: 'Celeste Mangalsutra' }
    ],
    metal: '925 Sterling Silver',
    availablePlatings: ['Yellow Gold', 'Rose Gold'],
    availableSizes: ['16 inch', '18 inch'],
    isCustomEngravable: false,
    requiresPlatingWarrantyNotice: true,
    isTopSeller: true,
    isFeatured: true,
    reviewCount: 29,
    stock: 10
  },
  {
    _id: 'prod-4',
    title: 'Cuban Curb Handcrafted Chain',
    slug: 'cuban-curb-handcrafted-chain',
    sku: 'AUR-M-1004',
    gender: 'men',
    subCategory: 'Chain',
    price: 5499,
    compareAtPrice: 7499,
    images: [
      { url: 'https://images.unsplash.com/photo-1611591475850-8b1e4a66a1a4?auto=format&fit=crop&w=800&q=80', alt: 'Cuban Chain' }
    ],
    metal: '925 Sterling Silver',
    availablePlatings: ['Rhodium White', 'Yellow Gold'],
    availableSizes: ['20 inch', '22 inch'],
    isCustomEngravable: true,
    requiresPlatingWarrantyNotice: true,
    isTopSeller: true,
    isFeatured: true,
    reviewCount: 44,
    stock: 12
  }
];

export function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <AnnouncementBar />
      <Header />

      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home mockProducts={sampleProducts} />} />
          <Route path="/collections/:slug" element={<Collection products={sampleProducts} />} />
          <Route path="/collections" element={<Collection products={sampleProducts} />} />
          <Route path="/product/:slug" element={<ProductDetail product={sampleProducts[0]} />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/account" element={<Account />} />
          <Route path="/track-order" element={<TrackOrder />} />
          <Route path="/customize" element={<Customize />} />
          <Route path="/support" element={<Support />} />
          <Route path="/support/:type" element={<Support />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:slug" element={<Blogs />} />
          <Route path="/support/warranty" element={<StaticPage type="warranty" />} />
          <Route path="/support/returns" element={<StaticPage type="returns" />} />
          
          {/* Admin Panel Route */}
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>

      <Footer />
      <FloatingWhatsApp />
      <WarrantyModal />
      <CartDrawer />
    </div>
  );
}

export default App;
