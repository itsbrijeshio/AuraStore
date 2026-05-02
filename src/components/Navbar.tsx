import { useState, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, X, Smartphone, ShoppingBag } from 'lucide-react';
import { useVertical } from '../contexts/VerticalContext';
import { useCart } from '../contexts/CartContext';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const { vertical, setVertical, accentColor } = useVertical();
  const { totalItems, setIsOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Bundles', path: '/bundles' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-midnight/80 backdrop-blur-xl border-b border-glass-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group" onClick={() => setVertical('all')}>
            <span className="text-2xl font-display font-extrabold tracking-tighter uppercase">
              AURA<span style={{ color: accentColor }}>STORE</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-xs font-bold uppercase tracking-[0.2em] transition-colors relative group",
                  location.pathname === link.path ? "text-white" : "text-sand/60 hover:text-white"
                )}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div 
                    layoutId="nav-pill"
                    className="absolute -bottom-1 left-0 right-0 h-0.5"
                    style={{ backgroundColor: accentColor }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2.5 rounded-full border border-white/10 hover:bg-white/5 transition-all">
              <Search className="w-4 h-4 text-white" />
            </button>
            <Link to="/admin" className="p-2.5 rounded-full border border-white/10 hover:bg-white/5 transition-all">
              <User className="w-4 h-4 text-white" />
            </Link>
            <button
              onClick={() => setIsOpen(true)}
              className="relative p-2.5 rounded-full border border-white/10 hover:bg-white/5 transition-all"
            >
              <ShoppingCart className="w-4 h-4 text-white" />
              {totalItems > 0 && (
                <span 
                  className="absolute -top-1 -right-1 w-4 h-4 text-[10px] font-bold flex items-center justify-center rounded-full text-midnight"
                  style={{ backgroundColor: accentColor }}
                >
                  {totalItems}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
             <button
              onClick={() => setIsOpen(true)}
              className="relative p-2 hover:bg-glass rounded-full transition-colors"
            >
              <ShoppingCart className="w-5 h-5 text-gray-400" />
              {totalItems > 0 && (
                <span 
                  className="absolute top-0 right-0 w-4 h-4 text-[10px] font-bold flex items-center justify-center rounded-full text-midnight"
                  style={{ backgroundColor: accentColor }}
                >
                  {totalItems}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 hover:bg-glass rounded-full"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden glass-card border-x-0 border-t-0 p-4 space-y-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-lg font-medium px-4 py-2 rounded-lg hover:bg-glass"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-glass-border flex justify-around">
               <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)}>
                  <User className="w-6 h-6 text-gray-400" />
               </Link>
               <button onClick={() => setIsMobileMenuOpen(false)}>
                  <Search className="w-6 h-6 text-gray-400" />
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
