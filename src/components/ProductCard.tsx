import { motion } from 'motion/react';
import { Star, TrendingUp, Zap } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../contexts/CartContext';
import { useVertical } from '../contexts/VerticalContext';
import { formatCurrency, cn } from '../lib/utils';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { accentColor } = useVertical();

  return (
    <motion.div
      whileHover={{ y: -5 }}
      style={{ perspective: '1000px' }}
      className="group relative"
    >
      <Link to={`/products/${product.id}`} className="block h-full">
        <div className="glass-card rounded-2xl overflow-hidden h-full flex flex-col transition-transform duration-500 group-hover:[transform:rotateX(2deg)_rotateY(-2deg)]">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-glass/20">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            
            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col space-y-2">
              {product.isTrending && (
                <span className="flex items-center px-2 py-1 text-[10px] font-bold bg-orange-500 text-white rounded-full uppercase tracking-tighter shadow-lg">
                  <TrendingUp className="w-3 h-3 mr-1" /> Trending
                </span>
              )}
              {product.isBestseller && (
                <span className="flex items-center px-2 py-1 text-[10px] font-bold bg-indigo-600 text-white rounded-full uppercase tracking-tighter shadow-lg">
                  <Zap className="w-3 h-3 mr-1" /> Best Seller
                </span>
              )}
            </div>

            {/* Vertical Pill */}
            <div className="absolute top-3 right-3">
              <span 
                className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-midnight shadow-lg"
                style={{ backgroundColor: product.vertical === 'mobile' ? '#3B82F6' : '#C9A84C' }}
              >
                {product.vertical}
              </span>
            </div>

            {/* Quick Add Overlay */}
            <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-midnight/90 to-transparent">
               <button
                  onClick={(e) => {
                    e.preventDefault();
                    addItem(product, 1);
                  }}
                  className="w-full py-2.5 rounded-xl font-bold text-sm transition-all active:scale-95 shadow-xl"
                  style={{ backgroundColor: accentColor, color: '#0A0A0F' }}
                >
                  Add to Cart
                </button>
            </div>
          </div>

          {/* Info */}
          <div className="p-5 flex-1 flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <p className="text-[10px] opacity-40 uppercase tracking-[0.2em] font-bold">
                {product.brand}
              </p>
              <div className="flex items-center text-xs opacity-60">
                <Star className="w-3 h-3 mr-1 fill-yellow-500 text-yellow-500" />
                {product.rating}
              </div>
            </div>
            
            <h3 className="font-display font-bold text-lg leading-tight mb-2 group-hover:accent-text transition-colors">
              {product.name}
            </h3>

            {product.vertical === 'mobile' && product.compatibility && (
              <p className="text-[10px] text-gray-500 font-medium mb-4">
                Compatible: {product.compatibility[0]}
              </p>
            )}

            <div className="mt-auto flex items-center space-x-3">
              <span className="text-xl font-display font-extrabold">{formatCurrency(product.price)}</span>
              {product.originalPrice > product.price && (
                <span className="text-sm opacity-40 line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
              {product.discount > 0 && (
                <span className="text-[10px] font-bold text-green-500">
                  {product.discount}% OFF
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
