import { Link } from 'react-router-dom';
import { Smartphone, ShoppingBag, Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';
import { useVertical } from '../contexts/VerticalContext';

export default function Footer() {
  const { accentColor } = useVertical();

  return (
    <footer className="bg-midnight border-t border-glass-border pt-20 pb-10 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-(--accent) opacity-5 blur-[120px]" style={{ backgroundColor: accentColor }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl font-display font-extrabold tracking-tighter uppercase">
                AURA<span style={{ color: accentColor }}>STORE</span>
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed max-w-sm text-sm">
              Premium mobile tech and fashion accessories unified under one artistic vision. Defining the new standard in curation.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="p-3 bg-glass rounded-full hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold mb-6">Mobile Accessories</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/products?vertical=mobile" className="hover:text-white transition-colors">Cases & Covers</Link></li>
              <li><Link to="/products?vertical=mobile" className="hover:text-white transition-colors">Chargers & Cables</Link></li>
              <li><Link to="/products?vertical=mobile" className="hover:text-white transition-colors">Screen Protection</Link></li>
              <li><Link to="/products?vertical=mobile" className="hover:text-white transition-colors">Power Banks</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-6">Fashion Accessories</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/products?vertical=fashion" className="hover:text-white transition-colors">Luxury Watches</Link></li>
              <li><Link to="/products?vertical=fashion" className="hover:text-white transition-colors">Designer Bags</Link></li>
              <li><Link to="/products?vertical=fashion" className="hover:text-white transition-colors">Sunglasses</Link></li>
              <li><Link to="/products?vertical=fashion" className="hover:text-white transition-colors">Wallets</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Return & Refund</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-glass-border pt-10 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <p className="text-gray-500 text-xs text-center md:text-left">
            © 2026 AuraStore. All rights reserved. Built for visual excellence.
          </p>
          <div className="flex space-x-6">
             <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-30 grayscale" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4 opacity-30 grayscale" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="Paypal" className="h-4 opacity-30 grayscale" />
          </div>
        </div>
      </div>
    </footer>
  );
}
