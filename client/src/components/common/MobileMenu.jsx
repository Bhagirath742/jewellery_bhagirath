import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  X, ChevronDown, Search, User, Heart, Globe, Sparkles, ArrowRight
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleMobileMenu, setLanguage } from '../../store/slices/uiSlice';
import { setCurrency } from '../../store/slices/currencySlice';
import { menuStructure } from './MegaMenu';

export const MobileMenu = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { isMobileMenuOpen, activeLanguage } = useSelector((state) => state.ui);
  const { currentCurrency, availableCurrencies } = useSelector((state) => state.currency);

  const [expandedItem, setExpandedItem] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Close drawer on route change
  useEffect(() => {
    if (isMobileMenuOpen) {
      dispatch(toggleMobileMenu(false));
    }
  }, [location.pathname, location.search]);

  // Lock body scroll and listen for Escape key when open
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        dispatch(toggleMobileMenu(false));
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen, dispatch]);

  if (!isMobileMenuOpen) return null;

  const closeMenu = () => dispatch(toggleMobileMenu(false));

  const toggleAccordion = (label) => {
    setExpandedItem((prev) => (prev === label ? null : label));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      closeMenu();
      navigate(`/collections/all?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={closeMenu}
      />

      {/* Slide-over Drawer */}
      <div className="relative z-10 w-[86%] max-w-sm bg-brand-cream h-full shadow-2xl flex flex-col justify-between overflow-hidden">
        {/* Top Bar */}
        <div className="px-5 py-4 border-b border-brand-border flex items-center justify-between bg-white">
          <Link to="/" onClick={closeMenu} className="flex items-center">
            <img
              src="/brand-logo.svg"
              alt="AURA & CO."
              className="h-9 w-auto object-contain"
            />
          </Link>
          <button
            onClick={closeMenu}
            className="p-2 -mr-2 text-brand-primary hover:text-brand-accent transition-colors rounded-full"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Input inside Drawer */}
        <div className="px-5 py-3 border-b border-brand-border/70 bg-brand-sand/50">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder={
                activeLanguage === 'hi'
                  ? 'आभूषण, रिंग, नेकलेस खोजें...'
                  : 'Search rings, chains, mangalsutra...'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white text-xs text-brand-primary pl-9 pr-4 py-2.5 rounded-full border border-brand-border focus:outline-none focus:border-brand-accent transition-all"
            />
            <Search className="w-4 h-4 text-brand-muted absolute left-3 top-2.5" />
          </form>
        </div>

        {/* Scrollable Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-5 py-3 divide-y divide-brand-border/60">
          {menuStructure.map((item) => {
            const hasChildren = Boolean(item.hasMega || item.dropdown);
            const isExpanded = expandedItem === item.label;

            if (!hasChildren) {
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={closeMenu}
                  className="flex items-center justify-between py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-brand-dark hover:text-brand-accent transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="bg-brand-accent/15 text-brand-accent border border-brand-accent/40 text-[9px] px-1.5 py-0.5 leading-none rounded-full font-sans tracking-wider">
                        {item.badge}
                      </span>
                    )}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-brand-muted" />
                </Link>
              );
            }

            return (
              <div key={item.label} className="py-1">
                <button
                  type="button"
                  onClick={() => toggleAccordion(item.label)}
                  aria-expanded={isExpanded}
                  className="w-full flex items-center justify-between py-3 text-xs font-medium tracking-[0.14em] uppercase text-brand-dark hover:text-brand-accent transition-colors"
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-brand-muted transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 text-brand-accent' : ''
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="pb-3 pl-3 space-y-3 border-l-2 border-brand-accent/40 ml-1">
                    {item.hasMega &&
                      item.columns?.map((col) => (
                        <div key={col.title} className="space-y-1.5">
                          <h4 className="font-serif text-xs font-bold text-brand-dark tracking-wide">
                            {col.title}
                          </h4>
                          <ul className="space-y-1">
                            {col.items.map((sub) => (
                              <li key={sub.slug}>
                                <Link
                                  to={`/collections/${sub.slug}`}
                                  onClick={closeMenu}
                                  className="block py-1 text-xs text-brand-muted hover:text-brand-accent transition-colors"
                                >
                                  {sub.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}

                    {item.dropdown && (
                      <ul className="space-y-1">
                        {item.dropdown.map((sub) => (
                          <li key={sub.path}>
                            <Link
                              to={sub.path}
                              onClick={closeMenu}
                              className="block py-1.5 text-xs text-brand-muted hover:text-brand-accent transition-colors"
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}

                    <Link
                      to={item.path}
                      onClick={closeMenu}
                      className="inline-flex items-center gap-1 pt-1 text-[11px] font-semibold uppercase tracking-wider text-brand-accent hover:underline"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>View All {item.label}</span>
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom Utility Bar: Account, Wishlist, Language & Currency */}
        <div className="border-t border-brand-border bg-white px-5 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <Link
              to="/account"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 py-2 px-3 rounded border border-brand-border text-xs font-medium text-brand-dark hover:border-brand-accent hover:text-brand-accent transition-colors"
            >
              <User className="w-3.5 h-3.5" />
              <span>Account</span>
            </Link>
            <Link
              to="/wishlist"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 py-2 px-3 rounded border border-brand-border text-xs font-medium text-brand-dark hover:border-brand-accent hover:text-brand-accent transition-colors"
            >
              <Heart className="w-3.5 h-3.5" />
              <span>Wishlist</span>
            </Link>
          </div>

          <div className="flex items-center justify-between pt-1 text-xs">
            <button
              type="button"
              onClick={() =>
                dispatch(setLanguage(activeLanguage === 'en' ? 'hi' : 'en'))
              }
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-brand-border hover:border-brand-accent text-brand-dark transition-colors uppercase font-serif text-[11px]"
            >
              <Globe className="w-3.5 h-3.5 text-brand-accent" />
              <span>{activeLanguage === 'en' ? 'हिंदी' : 'English'}</span>
            </button>

            <select
              aria-label="Select currency"
              value={currentCurrency}
              onChange={(e) => dispatch(setCurrency(e.target.value))}
              className="bg-brand-sand/60 border border-brand-border rounded text-[11px] py-1.5 px-2.5 font-medium text-brand-dark focus:outline-none focus:border-brand-accent"
            >
              {availableCurrencies.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} ({c.symbol})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
