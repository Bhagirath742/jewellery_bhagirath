import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, ShoppingBag, Heart, User, Menu, X, 
  ChevronDown, Globe, Sparkles 
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleCartDrawer } from '../../store/slices/cartSlice';
import { toggleMobileMenu, setLanguage } from '../../store/slices/uiSlice';
import { setCurrency } from '../../store/slices/currencySlice';
import MegaMenu from './MegaMenu';
import MobileMenu from './MobileMenu';

export const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector(state => state.cart.items);
  const totalCartCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);
  const { currentCurrency, availableCurrencies } = useSelector(state => state.currency);
  const { activeLanguage } = useSelector(state => state.ui);

  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchBox, setShowSearchBox] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [isHoveringMenu, setIsHoveringMenu] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSearchBox(false);
      navigate(`/collections/all?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <>
    <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${isScrolled ? 'bg-brand-cream/95 backdrop-blur-md shadow-sm border-b border-brand-border' : 'bg-brand-cream border-b border-brand-border/60'}`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Mobile Menu Button */}
          <div className="flex items-center flex-1 lg:flex-initial lg:hidden">
            <button 
              type="button"
              onClick={() => dispatch(toggleMobileMenu(true))}
              className="p-2 -ml-1 text-brand-primary hover:text-brand-accent transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
            <button 
              type="button"
              onClick={() => setShowSearchBox(!showSearchBox)}
              className="p-2 text-brand-primary hover:text-brand-accent transition-colors"
              aria-label="Search"
              aria-expanded={showSearchBox}
            >
              {showSearchBox ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>
          </div>

          {/* Brand Logo */}
          <div className="flex items-center justify-center lg:justify-start">
            <Link to="/" className="flex items-center space-x-2">
              <img 
                src="/brand-logo.svg" 
                alt="AURA & CO." 
                className="h-8 sm:h-11 lg:h-12 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Desktop Search Bar with Live Suggestions */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8 relative">
            <form onSubmit={handleSearchSubmit} className="w-full relative">
              <input
                type="text"
                placeholder={activeLanguage === 'hi' ? 'आभूषण, रिंग, नेकलेस खोजें...' : 'Search fine jewellery, rings, pendants...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-brand-sand/60 text-xs text-brand-primary pl-9 pr-4 py-2.5 rounded-full border border-brand-border focus:outline-none focus:border-brand-accent focus:bg-white transition-all tracking-wide"
              />
              <Search className="w-4 h-4 text-brand-muted absolute left-3 top-3" />
            </form>
          </div>

          {/* Right Action Icons: Language, Currency, Account, Wishlist, Cart */}
          <div className="flex items-center justify-end flex-1 lg:flex-initial space-x-2 sm:space-x-5 text-brand-primary">
            
            {/* Currency & Language selector */}
            <div className="hidden md:flex items-center space-x-2 text-[11px] font-medium tracking-wide">
              {/* Language Switch */}
              <button 
                onClick={() => dispatch(setLanguage(activeLanguage === 'en' ? 'hi' : 'en'))}
                className="px-2 py-1 rounded border border-brand-border hover:border-brand-accent text-brand-dark transition-colors uppercase font-serif"
              >
                {activeLanguage === 'en' ? 'हिंदी' : 'EN'}
              </button>

              {/* Currency Dropdown */}
              <div className="relative group">
                <select
                  value={currentCurrency}
                  onChange={(e) => dispatch(setCurrency(e.target.value))}
                  className="bg-transparent text-[11px] py-1 pl-1 pr-3 border-none focus:ring-0 font-medium cursor-pointer text-brand-dark"
                >
                  {availableCurrencies.map(c => (
                    <option key={c.code} value={c.code}>{c.code} ({c.symbol})</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Account */}
            <Link to="/account" className="p-1.5 hover:text-brand-accent transition-colors" title="Account">
              <User className="w-5 h-5" />
            </Link>

            {/* Wishlist */}
            <Link to="/wishlist" className="p-1.5 hover:text-brand-accent transition-colors hidden sm:block relative" title="Wishlist">
              <Heart className="w-5 h-5" />
            </Link>

            {/* Cart Button */}
            <button 
              onClick={() => dispatch(toggleCartDrawer(true))}
              className="p-1.5 hover:text-brand-accent transition-colors relative flex items-center"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-accent text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center animate-bounce-short">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Expandable Search Bar */}
        {showSearchBox && (
          <div className="lg:hidden pb-3 pt-1 border-t border-brand-border/40">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                autoFocus
                placeholder={activeLanguage === 'hi' ? 'आभूषण, रिंग, नेकलेस खोजें...' : 'Search fine jewellery, rings, pendants...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white text-xs text-brand-primary pl-9 pr-20 py-2.5 rounded-full border border-brand-border focus:outline-none focus:border-brand-accent transition-all tracking-wide"
              />
              <Search className="w-4 h-4 text-brand-muted absolute left-3 top-2.5" />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bg-brand-primary text-white text-[10px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full hover:bg-brand-accent transition-colors"
              >
                Go
              </button>
            </form>
          </div>
        )}

        {/* Desktop Mega Menu Bar */}
        <div className="hidden lg:block border-t border-brand-border/40">
          <MegaMenu onHoverGroup={setIsHoveringMenu} activeGroup={isHoveringMenu} />
        </div>
      </div>
    </header>
    <MobileMenu />
    </>
  );
};

export default Header;
