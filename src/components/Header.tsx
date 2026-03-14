import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, ArrowRight, Sun, Zap, Shield, Settings, Search, ShoppingCart } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import RightDrawer from './RightDrawer';
import SearchModal from './SearchModal';

const navItems = [
  { name: 'Home', id: 'hero' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Products', href: '/products' },
  { name: 'Projects', href: '/projects' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Blogs', href: '/blogs' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id?: string) => {
    if (!id) return;
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
        }
      }, 150);
    } else {
      const element = document.getElementById(id);
      if (element) {
        window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-700",
          isScrolled
            ? "bg-white/70 backdrop-blur-2xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)] py-2 noise-overlay border-b border-grey-100/50"
            : "bg-transparent py-4"
        )}
      >
        <div className="container-wide">
          <div className="flex justify-between items-center h-20 md:h-24 transition-all duration-300">
            {/* Logo */}
            <div
              className="flex items-center cursor-pointer group flex-shrink-0"
              onClick={() => navigate('/')}
            >
              <div className="w-14 h-14 md:w-20 md:h-20 bg-white rounded-2xl flex items-center justify-center overflow-hidden p-2 shadow-xl shadow-grey-900/5 group-hover:scale-105 transition-all duration-500">
                <img
                  src="/logo.png"
                  alt="RJ Sunsol"
                  className="w-full h-full object-contain filter drop-shadow-md"
                />
              </div>
              <div className="ml-4">
                <span className="font-black text-lg md:text-xl tracking-tighter block leading-none text-grey-900 uppercase">RJ SUNSOL</span>
                <span className="text-primary font-bold text-[8px] uppercase tracking-[0.3em]">Green Energy</span>
              </div>
            </div>



            {/* Actions */}
            <div className="hidden lg:flex items-center gap-6">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigate('/contact')}
                  className="hidden md:flex items-center px-6 py-2.5 bg-grey-900 text-white font-bold rounded-2xl hover:bg-primary transition-colors duration-300 gap-2 shadow-lg shadow-grey-900/10"
                >
                  <span>Book Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <div className="w-[1px] h-8 bg-grey-100 mx-2" />
                <button
                  onClick={() => setIsDrawerOpen(true)}
                  className="p-3 bg-primary text-white rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20"
                >
                  <Menu className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Mobile Toggle */}
            <button
              className="lg:hidden p-2 text-primary focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-grey-100 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => {
                      item.href ? navigate(item.href) : scrollToSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left font-bold text-grey-800 text-lg py-2 border-b border-grey-50"
                  >
                    {item.name}
                  </button>
                ))}
                <button
                  onClick={() => {
                    navigate('/contact');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all text-sm"
                >
                  Get Quote
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <RightDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
