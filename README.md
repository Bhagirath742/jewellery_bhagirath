# AURA & CO. — Bespoke Fine Luxury Jewellery E-Commerce

A full-stack luxury e-commerce platform built specifically for custom and heirloom jewellery brands using **React 18, Vite, Tailwind CSS, Redux Toolkit, Node.js, Express, and MongoDB**.

---

## 🌟 Key Features

### Storefront & Client Experience
- **Luxury Aesthetic**: Cormorant Garamond serif headers, Montserrat sans-serif body, Imperial Warm Gold accents (`#D4AF37`) and Obsidian Onyx (`#1A1A1A`).
- **Dynamic Mega Menu**: Admin-configurable navigation structure for Men, Women, Kids, Featured Collections, and Bespoke orders.
- **Dynamic Collection Filtering**: Real-time filtering by Gender, Metal, Plating finish (Yellow Gold, Rose Gold, Rhodium White), Price Slider, and Availability.
- **Product Experience**:
  - High-resolution image zoom and hover preview.
  - Indian ring/bracelet size selector with size-guide assistance.
  - Complimentary custom engraving input saved directly with orders.
  - 6-digit Indian PIN code delivery and BlueDart courier checker.
  - Bilingual (English / Hindi) Lifetime Replating Warranty acceptance modal before checkout.
- **Cart & Discounts**:
  - Slide-in Drawer Cart + Full Bag View.
  - Automatic Bundle Discount computation (Buy 2+ items -> 10% off automatically).
  - Promo coupon support (`AURA10`, `WELCOME15`).
- **Checkout & Payments**:
  - Razorpay payment gateway integration (UPI, Credit/Debit cards, NetBanking) and Cash on Delivery (COD).
  - Indian Jewellery 3% GST calculation and tax invoice generation.
  - Pincode city/state auto-population.
- **Bespoke Atelier (`/customize`)**:
  - Custom design wizard with reference photo upload (Cloudinary support) or Pinterest link.
  - Metal, purity, budget range, and gemstone selectors.
  - Instant Bespoke Request tracking ID.
- **Client Vault (`/account`) & Logistics (`/track-order`)**:
  - Order history with downloadable GST invoices.
  - Step-by-step transit timeline from atelier handcrafting to BlueDart OTP delivery.
  - Digital Lifetime Replating certificates.
- **Multi-Currency & Bilingual (i18n)**:
  - Real-time currency selector (INR ₹, USD $, AED, GBP £).
  - English & Hindi language switcher for key warranty policies and UI strings.

### Executive Admin Panel (`/admin`)
- **Operations Dashboard**: Gross monthly revenue, active order counts, low stock warnings, open tickets, and new bespoke requests.
- **Order & Shipping Control**: Update statuses (`In making`, `Shipped`, `Delivered`), assign courier AWB tracking numbers, and print labels.
- **Bespoke Desk**: Review uploaded reference photos, assign lead atelier designers, update 3D CAD status, and issue custom quotations.
- **Catalogue & Inventory**: Monitor 925 sterling silver purity levels, plating options, and stock alerts.

---

## 📁 Project Structure

```
custom-jewellery-ecommerce/
├── server/
│   ├── src/
│   │   ├── config/             # DB, Cloudinary, Razorpay settings
│   │   ├── middleware/         # JWT Auth, Roles, Error Handler
│   │   ├── models/             # Product, Category, Order, User, CustomRequest, Ticket, Blog, SiteSettings
│   │   ├── routes/             # REST Endpoints (/auth, /products, /orders, /payments, /admin, etc.)
│   │   └── server.js           # Express API Server Bootstrap
│   ├── scripts/
│   │   └── seed.js             # 40 Products, Categories & Settings Seed Script
│   ├── .env.example
│   └── package.json
│
└── client/
    ├── src/
    │   ├── components/         # Header, MegaMenu, Footer, AnnouncementBar, ProductCard, CartDrawer, WarrantyModal
    │   ├── pages/              # Home, Collection, ProductDetail, Checkout, Login, Account, TrackOrder, Customize, Support, Blogs, StaticPage, AdminDashboard
    │   ├── store/              # Redux Slices (cart, auth, ui, currency)
    │   ├── App.jsx             # React Routes
    │   └── main.jsx
    ├── index.html
    ├── tailwind.config.js
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Local Setup & Installation

### 1. Prerequisites
- Node.js (v18 or higher)
- MongoDB running locally (`mongodb://localhost:27017`) or a MongoDB Atlas cluster URI.

### 2. Backend Setup
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI, JWT Secret, and Razorpay Keys

# Seed 40 Sample Luxury Products & Categories:
npm run seed

# Start API Server:
npm run dev
# Server will run on http://localhost:5000
```

### 3. Frontend Setup
```bash
cd ../client
npm install
npm run dev
# Vite client will launch on http://localhost:5173
```

---

## ☁️ Deployment Guide

### Client Deployment (Vercel / Netlify)
1. Push the code to GitHub.
2. In Vercel or Netlify, set root directory to `client`.
3. Set build command to `npm run build` and output directory to `dist`.
4. Configure environment variable: `VITE_API_BASE_URL=https://your-backend-domain.com/api`.

### Server Deployment (Render / Railway / VPS)
1. In Render/Railway, set root directory to `server`.
2. Build command: `npm install`.
3. Start command: `node src/server.js`.
4. Add environment variables from `server/.env.example` (`MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `RAZORPAY_KEY_ID`, etc.).
