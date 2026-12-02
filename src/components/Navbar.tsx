import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { ElevationLogo } from './ElevationLogo';
import { RESTAURANT_INFO } from '../data/menuData';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAbout: () => void;
  onOpenVenue: () => void;
}

const NAV_LINKS: Array<{
  label: string;
  href: string;
  modal?: 'about' | 'venue';
}> = [
  { label: 'Our kitchen', href: '#story' },
  { label: 'Full menu', href: '#menu' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'About Us', href: '#about', modal: 'about' },
  { label: 'Our Venue', href: '#venue', modal: 'venue' },
  { label: 'Visit us', href: '#footer' },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenAbout,
  onOpenVenue,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isCream, setIsCream] = useState(
    () => document.documentElement.getAttribute('data-theme') === 'cream'
  );

  const handleModalClick = (modal: 'about' | 'venue') => {
    if (modal === 'about') {
      onOpenAbout();
    } else {
      onOpenVenue();
    }
  };

  const toggleTheme = () => {
    const next = !isCream;
    setIsCream(next);
    if (next) {
      document.documentElement.setAttribute('data-theme', 'cream');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('elevation-theme', next ? 'cream' : 'dark');
    } catch {}
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 py-4 transition-[background-color,border-color,box-shadow] duration-300 border-b ${
        scrolled
          ? 'bg-canvas/85 backdrop-blur-lg border-ink/[0.08] shadow-[0_12px_32px_rgba(0,0,0,0.32)]'
          : 'bg-transparent border-transparent shadow-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
        <a href="#hero" aria-label="Elevation Café Home" className="focus:outline-none">
          <ElevationLogo />
        </a>

        {/* Center Smooth-Scroll Links */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) =>
            link.modal ? (
              <button
                key={link.href}
                type="button"
                onClick={() => handleModalClick(link.modal!)}
                className="text-xs font-medium tracking-[0.12em] text-muted hover:text-ink transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 w-full h-[1.5px] bg-[#9E1F1E] scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </button>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium tracking-[0.12em] text-muted hover:text-ink transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 w-full h-[1.5px] bg-[#9E1F1E] scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </a>
            )
          )}
        </nav>

        {/* Right: Order Pill Button with Animated Burgundy Count Badge */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isCream ? 'Switch to dark mode' : 'Switch to light cream mode'}
            title={isCream ? 'Dark mode' : 'Light cream mode'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full glass-card hover:border-ink/25 transition-colors duration-200 text-ink"
          >
            {isCream ? (
              <Moon className="w-4 h-4 text-brass" />
            ) : (
              <Sun className="w-4 h-4 text-brass" />
            )}
          </button>
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-1.5 sm:gap-2.5 pl-3 pr-2.5 sm:pl-4 sm:pr-3 py-2 rounded-full glass-card hover:border-ink/25 transition-colors duration-200 text-xs font-medium tracking-wider text-ink"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-brass" />
            <span>Order</span>
            <motion.span
              key={cartCount}
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 460, damping: 18 }}
              className={`min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-bold tabular-nums flex items-center justify-center transition-colors ${
                cartCount > 0
                  ? 'bg-[#9E1F1E] text-[#F7F5F0] shadow-[0_0_12px_rgba(158,31,30,0.6)]'
                  : 'bg-ink/10 text-muted'
              }`}
            >
              {cartCount}
            </motion.span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full glass-card text-ink"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-3 mx-4 rounded-2xl glass-card p-5 shadow-2xl"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) =>
                link.modal ? (
                  <button
                    key={link.href}
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      handleModalClick(link.modal!);
                    }}
                    className="py-2 text-left text-sm font-medium text-ink/90 hover:text-brass border-b border-ink/5"
                  >
                    {link.label}
                  </button>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-2 text-sm font-medium text-ink/90 hover:text-brass border-b border-ink/5 last:border-0"
                  >
                    {link.label}
                  </a>
                )
              )}
            </div>
            <div className="mt-4 pt-3 border-t border-ink/10 flex items-center justify-between text-xs text-muted">
              <a href={RESTAURANT_INFO.phones[0].href} className="hover:text-ink">
                {RESTAURANT_INFO.phones[0].display}
              </a>
              <a href={RESTAURANT_INFO.phones[1].href} className="hover:text-ink">
                {RESTAURANT_INFO.phones[1].display}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

