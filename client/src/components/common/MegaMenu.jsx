import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ChevronDown, Diamond, Shield, Award } from 'lucide-react';

export const menuStructure = [
  { label: 'Home', path: '/' },
  { 
    label: 'Women', 
    path: '/collections/women',
    hasMega: true,
    columns: [
      {
        title: 'Rings & Bands',
        items: [
          { name: 'Solitaire Rings', slug: 'women-rings?style=solitaire' },
          { name: 'Eternity Bands', slug: 'women-rings?style=eternity' },
          { name: 'Stackable Rings', slug: 'women-rings?style=stackable' },
          { name: 'Halo Cocktail Rings', slug: 'women-rings?style=cocktail' }
        ]
      },
      {
        title: 'Earrings & Hoops',
        items: [
          { name: 'Diamond Studs', slug: 'women-earrings?style=studs' },
          { name: 'Drop & Dangle', slug: 'women-earrings?style=drop' },
          { name: 'Huggie Hoops', slug: 'women-earrings?style=huggies' },
          { name: 'Heritage Jhumkas', slug: 'women-earrings?style=heritage' }
        ]
      },
      {
        title: 'Necklaces & Mangalsutra',
        items: [
          { name: 'Modern Mangalsutras', slug: 'women-mangalsutra' },
          { name: 'Choker & Tennis Necklaces', slug: 'women-necklaces?style=tennis' },
          { name: 'Solitaire Pendants', slug: 'women-pendants' },
          { name: 'Layered Chains', slug: 'women-necklaces?style=layered' }
        ]
      },
      {
        title: 'Bracelets & Anklets',
        items: [
          { name: 'Tennis Bracelets', slug: 'women-bracelets?style=tennis' },
          { name: 'Cuffs & Bangles', slug: 'women-bracelets?style=cuff' },
          { name: 'Silver Charm Anklets', slug: 'women-anklets' }
        ]
      }
    ],
    highlight: {
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
      title: 'The Royal Solitaire Collection',
      tag: 'Handcrafted in 925 Silver with 18k Micron Gold'
    }
  },
  { 
    label: 'Men', 
    path: '/collections/men',
    hasMega: true,
    columns: [
      {
        title: 'Signet & Bands',
        items: [
          { name: 'Signet Rings', slug: 'men-rings?style=signet' },
          { name: 'Onyx Statement Rings', slug: 'men-rings?style=onyx' },
          { name: 'Minimalist Bands', slug: 'men-rings?style=band' }
        ]
      },
      {
        title: 'Chains & Neckpieces',
        items: [
          { name: 'Cuban Curb Chains', slug: 'men-chains?style=cuban' },
          { name: 'Rope & Box Chains', slug: 'men-chains?style=rope' },
          { name: 'Shield & Dog Tag Pendants', slug: 'men-pendants' }
        ]
      },
      {
        title: 'Bracelets & Studs',
        items: [
          { name: 'Kada & Solid Cuffs', slug: 'men-bracelets?style=kada' },
          { name: 'Chain Bracelets', slug: 'men-bracelets?style=chain' },
          { name: 'Solitaire Studs for Men', slug: 'men-studs' }
        ]
      },
      {
        title: 'Executive Accessories',
        items: [
          { name: 'Cufflinks & Tie Pins', slug: 'men-accessories' },
          { name: 'Custom Engraved Brooches', slug: 'men-accessories?type=brooch' }
        ]
      }
    ],
    highlight: {
      image: 'https://images.unsplash.com/photo-1611591475850-8b1e4a66a1a4?auto=format&fit=crop&w=600&q=80',
      title: 'The Sovereign Men Series',
      tag: 'Architectural lines & heavy sterling density'
    }
  },
  { label: 'Kids', path: '/collections/kids' },
  { label: 'Featured', path: '/collections/featured' },
  { label: 'Customize', path: '/customize', badge: 'Bespoke' },
  { label: 'Blogs', path: '/blogs' },
  { label: 'Track Order', path: '/track-order' },
  { 
    label: 'Support', 
    path: '/support',
    dropdown: [
      { name: 'Track Order', path: '/track-order' },
      { name: 'Raise Support Ticket', path: '/support/ticket' },
      { name: 'FAQ & Care Guide', path: '/support/faq' },
      { name: 'Warranty & Replating Terms', path: '/support/warranty' }
    ]
  }
];

export const MegaMenu = () => {
  const [activeMenu, setActiveMenu] = useState(null);

  return (
    <nav className="relative flex items-center justify-center gap-5 xl:gap-8 py-3 text-[11px] font-medium tracking-[0.12em] uppercase">
      {menuStructure.map((item, idx) => (
        <div 
          key={idx}
          className="relative group py-1 shrink-0"
          onMouseEnter={() => setActiveMenu(item.label)}
          onMouseLeave={() => setActiveMenu(null)}
        >
          <Link 
            to={item.path} 
            className="flex items-center gap-1.5 py-1 whitespace-nowrap text-brand-dark/90 hover:text-brand-accent transition-colors font-medium relative"
          >
            <span>{item.label}</span>
            {item.hasMega && <ChevronDown className="w-3 h-3 text-brand-muted group-hover:rotate-180 transition-transform duration-200" />}
            {item.dropdown && <ChevronDown className="w-3 h-3 text-brand-muted" />}
            {item.badge && (
              <span className="bg-brand-accent/15 text-brand-accent border border-brand-accent/40 text-[9px] px-1.5 py-0.5 leading-none rounded-full font-sans tracking-wider">
                {item.badge}
              </span>
            )}
          </Link>

          {/* Simple Dropdown */}
          {item.dropdown && (
            <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-xl border border-brand-border min-w-[200px] py-2 z-50 rounded-sm">
              {item.dropdown.map((sub, sIdx) => (
                <Link
                  key={sIdx}
                  to={sub.path}
                  className="block px-4 py-2 text-[11px] text-brand-primary hover:bg-brand-sand hover:text-brand-accent normal-case font-normal transition-colors"
                >
                  {sub.name}
                </Link>
              ))}
            </div>
          )}

          {/* Full-Width Mega Menu Container */}
          {item.hasMega && activeMenu === item.label && (
            <div className="fixed left-0 right-0 top-[125px] w-full bg-white shadow-2xl border-t border-b border-brand-border py-8 px-12 z-50 transition-all duration-300">
              <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8">
                
                {/* Mega Menu Category Columns (8 Cols) */}
                <div className="col-span-8 grid grid-cols-4 gap-6">
                  {item.columns.map((col, colIdx) => (
                    <div key={colIdx} className="space-y-3">
                      <h4 className="font-serif font-bold text-sm tracking-wide text-brand-dark border-b border-brand-border pb-1">
                        {col.title}
                      </h4>
                      <ul className="space-y-2 text-[11px] normal-case text-brand-muted">
                        {col.items.map((sub, sIdx) => (
                          <li key={sIdx}>
                            <Link 
                              to={`/collections/${sub.slug}`}
                              className="hover:text-brand-accent transition-colors block py-0.5"
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Highlight Spotlight Card (4 Cols) */}
                <div className="col-span-4 pl-6 border-l border-brand-border">
                  <div className="relative group/card overflow-hidden rounded bg-brand-sand p-4 flex flex-col justify-between h-full">
                    <img 
                      src={item.highlight.image} 
                      alt={item.highlight.title} 
                      className="w-full h-44 object-cover rounded mb-3 group-hover/card:scale-105 transition-transform duration-500"
                    />
                    <div>
                      <span className="text-[10px] text-brand-accent tracking-widest uppercase font-semibold">Special Edition</span>
                      <h5 className="font-serif text-base font-semibold text-brand-dark mt-0.5">{item.highlight.title}</h5>
                      <p className="text-[11px] text-brand-muted normal-case mt-1">{item.highlight.tag}</p>
                      <Link 
                        to={item.path} 
                        className="inline-block mt-3 text-[11px] font-semibold text-brand-accent underline underline-offset-4 tracking-wider hover:text-brand-accentHover"
                      >
                        EXPLORE NOW →
                      </Link>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}
        </div>
      ))}
    </nav>
  );
};

export default MegaMenu;
