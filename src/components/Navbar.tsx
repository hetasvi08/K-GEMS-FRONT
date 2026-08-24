import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown, Diamond } from 'lucide-react';
import { Page } from '../types';
import logo from '../assets/3.png';

export const Navbar: React.FC = () => {
  const { currentPage, setCurrentPage, setIsSearchOpen } = useShop();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initially
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; page: Page; hasMega?: boolean }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Gold', page: 'gold-jewellery' },
    { label: 'Silver', page: 'silver-jewellery' },
    { label: 'Diamond', page: 'diamond-jewellery' },
    { label: 'About', page: 'about' },
    { label: 'Contact', page: 'contact' }
  ];

  const isTransparent = currentPage === 'home' && !isScrolled;

  return (
    <header className="fixed top-0 z-[1000] w-full transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]">
      {/* Main Navbar Bar */}
      <div
        className={`h-[var(--color-nav-height)] md:h-[84px] flex items-center transition-all duration-400 ease-in-out ${
          isTransparent 
            ? 'bg-transparent border-b border-white/15 shadow-none backdrop-blur-none' 
            : 'bg-white/98 border-b border-border-light shadow-sm backdrop-blur-[20px]'
        }`}
      >
        <div className="container mx-auto px-6 md:px-10 max-w-[1400px] flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <img 
              src={logo}
              alt="SR & Co. Shree Radhika Gems" 
              className={`h-[50px] md:h-[100px] object-contain transition-all duration-400 ease-in-out `}
            />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <div
                key={link.page}
                className="relative"
              >
                <button
                  onClick={() => setCurrentPage(link.page)}
                  className={`text-[0.85rem] tracking-[0.1em] uppercase flex items-center gap-1.5 py-2 relative transition-colors duration-300 ease-in-out ${
                    currentPage === link.page ? 'font-semibold' : 'font-normal'
                  } ${
                    currentPage === link.page && !isTransparent 
                      ? 'text-accent-gold' 
                      : (isTransparent ? 'text-white hover:text-white/70' : 'text-text-primary hover:text-accent-gold')
                  }`}
                >
                  {link.label}
                  {link.hasMega && <ChevronDown size={14} className="opacity-60" />}
                  {currentPage === link.page && (
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-[1px] transition-colors duration-400 ease-in-out ${
                        isTransparent ? 'bg-white' : 'bg-accent-gold'
                      }`}
                    />
                  )}
                </button>
              </div>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-4">
            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className={`p-2 flex items-center justify-center transition-colors duration-300 ease-in-out ${
                isTransparent ? 'text-white hover:text-white/70' : 'text-text-primary hover:text-accent-gold'
              }`}
              aria-label="Search"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              className={`lg:hidden p-2 transition-colors duration-300 ${
                isTransparent ? 'text-white' : 'text-text-primary'
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="animate-[fadeIn_0.3s_ease-out] bg-bg-main border-b border-border-medium p-8 flex flex-col gap-6 shadow-md lg:hidden">
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => {
                setIsMobileMenuOpen(false);
                setCurrentPage(link.page);
              }}
              className={`text-xl font-heading text-left border-b border-border-light pb-4 transition-colors ${
                currentPage === link.page ? 'text-accent-gold' : 'text-text-primary hover:text-accent-gold'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
