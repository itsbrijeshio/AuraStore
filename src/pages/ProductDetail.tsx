import { useParams, Link } from 'react-router-dom';
import { useVertical } from '../contexts/VerticalContext';
import { useCart } from '../contexts/CartContext';
import { PRODUCTS } from '../data/mockData';
import { useState, useMemo, useEffect } from 'react';
import { Star, ShieldCheck, Truck, RotateCcw, Share2, Plus, Minus, Check, ChevronRight, ArrowRight, ShoppingBag } from 'lucide-react';
import { formatCurrency, cn } from '../lib/utils';
import { motion } from 'motion/react';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const { accentColor, setVertical } = useVertical();
  const { addItem } = useCart();
  
  const product = useMemo(() => PRODUCTS.find(p => p.id === id), [id]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedVariant, setSelectedVariant] = useState('');

  useEffect(() => {
    if (product) {
      setVertical(product.vertical);
      if (product.vertical === 'mobile' && product.compatibility) {
        setSelectedModel(product.compatibility[0]);
      }
      if (product.colors) {
        setSelectedVariant(product.colors[0].name);
      } else if (product.variants) {
        setSelectedVariant(product.variants.options[0]);
      }
    }
  }, [product, setVertical]);

  if (!product) return <div className="h-screen flex items-center justify-center">Product not found</div>;

  const relatedProducts = PRODUCTS.filter(p => p.vertical === product.vertical && p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-midnight pt-10 pb-20 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest opacity-40 mb-10">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to={`/products?vertical=${product.vertical}`} className="hover:text-white capitalize transition-colors">{product.vertical}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="truncate max-w-[200px]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Images */}
          <div className="space-y-6">
            <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-glass/20 border border-glass-border group">
               <motion.div 
                 className="absolute inset-0 bg-(--accent) opacity-10 blur-[100px]" 
                 style={{ backgroundColor: accentColor }}
                 animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                 transition={{ duration: 5, repeat: Infinity }}
               />
               <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover relative z-10 p-10 md:p-20 group-hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute top-6 right-6 z-20">
                 <button className="p-3 bg-midnight/40 backdrop-blur-xl rounded-full border border-white/10 hover:bg-midnight/60 transition-colors">
                    <Share2 className="w-5 h-5" />
                 </button>
               </div>
               
               <div className="absolute bottom-6 left-6 z-20">
                  <div className="flex items-center space-x-2 px-4 py-2 bg-midnight/40 backdrop-blur-xl rounded-full border border-white/10">
                     <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                     <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">360° VIEW AVAILABLE</span>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={cn(
                    "aspect-square rounded-2xl overflow-hidden glass-card transition-all p-2",
                    selectedImage === i ? "border-2 opacity-100" : "opacity-40 hover:opacity-100"
                  )}
                  style={selectedImage === i ? { borderColor: accentColor } : {}}
                >
                  <img src={img} alt="" className="w-full h-full object-cover rounded-lg" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Content */}
          <div className="space-y-8">
            <div className="space-y-4">
               <div className="flex items-center space-x-4">
                  <span 
                    className="px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-midnight"
                    style={{ backgroundColor: accentColor }}
                  >
                    {product.vertical} Vertical
                  </span>
                  <span className="text-sm font-bold opacity-40 uppercase tracking-[0.2em]">{product.brand}</span>
               </div>
               <h1 className="text-4xl md:text-5xl font-display font-extrabold tracking-tighter leading-tight">
                 {product.name}
               </h1>
               <div className="flex items-center space-x-4">
                  <div className="flex items-center text-yellow-500">
                    {Array(5).fill(null).map((_, i) => (
                      <Star key={i} className={cn("w-4 h-4 fill-current", i >= Math.floor(product.rating) && "opacity-30")} />
                    ))}
                  </div>
                  <span className="text-xs font-bold opacity-60">{product.rating} ({product.reviewCount} Verified Reviews)</span>
               </div>
            </div>

            <div className="flex items-end space-x-4">
               <span className="text-4xl font-display font-black">{formatCurrency(product.price)}</span>
               {product.originalPrice > product.price && (
                 <div className="flex items-center space-x-2 mb-1">
                    <span className="text-lg opacity-40 line-through font-medium">{formatCurrency(product.originalPrice)}</span>
                    <span className="px-2 py-0.5 bg-green-500 rounded text-[10px] font-bold text-midnight uppercase tracking-tighter">Save {product.discount}%</span>
                 </div>
               )}
            </div>

            <hr className="border-glass-border" />

            {/* Selectors */}
            <div className="space-y-6">
               {product.vertical === 'mobile' && product.compatibility && (
                 <div className="space-y-4">
                   <h4 className="text-xs font-bold uppercase tracking-widest opacity-60">Select Your Model</h4>
                   <div className="flex flex-wrap gap-2">
                     {product.compatibility.map(model => (
                        <button
                          key={model}
                          onClick={() => setSelectedModel(model)}
                          className={cn(
                            "px-4 py-2 rounded-xl text-sm font-bold border transition-all",
                            selectedModel === model ? "accent-bg text-midnight accent-border" : "border-glass-border hover:border-white/20"
                          )}
                          style={selectedModel === model ? { backgroundColor: accentColor, borderColor: accentColor } : {}}
                        >
                          {model}
                        </button>
                     ))}
                   </div>
                 </div>
               )}

               {(product.colors || product.variants) && (
                 <div className="space-y-4">
                   <h4 className="text-xs font-bold uppercase tracking-widest opacity-60">
                     {product.variants?.type === 'size' ? 'Choose Size' : 'Select Color'}
                   </h4>
                   <div className="flex flex-wrap gap-3">
                     {product.colors ? product.colors.map(color => (
                        <button
                           key={color.name}
                           onClick={() => setSelectedVariant(color.name)}
                           className={cn(
                             "w-10 h-10 rounded-full border-2 p-1 transition-all",
                             selectedVariant === color.name ? "border-white" : "border-transparent"
                           )}
                           title={color.name}
                        >
                          <div className="w-full h-full rounded-full shadow-inner" style={{ backgroundColor: color.hex }} />
                        </button>
                     )) : product.variants?.options.map(opt => (
                        <button
                          key={opt}
                          onClick={() => setSelectedVariant(opt)}
                          className={cn(
                            "px-4 py-2 rounded-xl text-sm font-bold border transition-all",
                            selectedVariant === opt ? "accent-bg text-midnight accent-border" : "border-glass-border hover:border-white/20"
                          )}
                          style={selectedVariant === opt ? { backgroundColor: accentColor, borderColor: accentColor } : {}}
                        >
                          {opt}
                        </button>
                     ))}
                   </div>
                 </div>
               )}
            </div>

            {/* Quantity and CTA */}
            <div className="flex flex-col md:flex-row gap-4 pt-4">
               <div className="flex items-center bg-glass rounded-2xl p-1 w-fit">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-4 hover:bg-white/10 rounded-xl transition-colors"><Minus className="w-4 h-4" /></button>
                  <span className="w-12 text-center font-display font-black text-xl">{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)} className="p-4 hover:bg-white/10 rounded-xl transition-colors"><Plus className="w-4 h-4" /></button>
               </div>
               <button 
                  onClick={() => addItem(product, quantity, selectedVariant, selectedModel)}
                  className="flex-1 py-5 rounded-2xl font-bold text-lg shadow-xl transition-all active:scale-95 flex items-center justify-center space-x-3"
                  style={{ backgroundColor: accentColor, color: '#0A0A0F' }}
               >
                  <ShoppingBag className="w-5 h-5" />
                  <span>ADD TO CART</span>
               </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-glass-border">
               {[
                 { icon: ShieldCheck, text: "Authentic" },
                 { icon: Truck, text: "Free Shipping" },
                 { icon: RotateCcw, text: "7 Day Returns" },
                 { icon: Check, text: "1Yr Warranty" }
               ].map((badge, i) => (
                 <div key={i} className="flex flex-col items-center text-center space-y-2 opacity-50">
                    <badge.icon className="w-5 h-5 font-bold" />
                    <span className="text-[10px] uppercase font-bold tracking-widest">{badge.text}</span>
                 </div>
               ))}
            </div>

            {/* Description/Highlights */}
            <div className="space-y-4">
               <h4 className="text-xl font-display font-bold">Product Highlights</h4>
               <ul className="space-y-2">
                 {product.description.split('.').filter(s => s).map((sentence, i) => (
                    <li key={i} className="flex items-start space-x-3 text-gray-400 text-sm">
                       <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: accentColor }} />
                       <span>{sentence.trim()}.</span>
                    </li>
                 ))}
               </ul>
            </div>
          </div>
        </div>

        {/* Below Fold */}
        <div className="mt-32">
           <div className="grid md:grid-cols-3 gap-12">
              <div className="md:col-span-2 glass-card p-10 rounded-[2.5rem]">
                 <h3 className="text-2xl font-display font-bold mb-8">Specification Details</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                    {Object.entries(product.specifications || {}).map(([key, val]) => (
                       <div key={key} className="flex justify-between border-b border-glass-border pb-4">
                          <span className="text-xs uppercase font-bold opacity-30">{key.replace(/([A-Z])/g, ' $1')}</span>
                          <span className="text-sm font-medium">{Array.isArray(val) ? val.join(', ') : val}</span>
                       </div>
                    ))}
                 </div>
              </div>
              <div className="glass-card p-10 rounded-[2.5rem] bg-gradient-to-br from-glass to-(--accent)/5" style={{ '--accent': accentColor } as any}>
                 <h3 className="text-xl font-display font-bold mb-4">Combo Offer Available</h3>
                 <p className="text-sm text-gray-400 leading-relaxed mb-8">Add an additional accessory and unlock a flat 15% discount on the entire bundle. Limited time only!</p>
                 <Link to="/products" className="accent-text text-sm font-bold flex items-center space-x-2">
                    <span>Shop More</span>
                    <ArrowRight className="w-4 h-4" />
                 </Link>
              </div>
           </div>
        </div>

        {/* Related Products */}
        <div className="mt-32">
           <h2 className="text-3xl font-display font-bold mb-10">You May Also Like</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
           </div>
        </div>
      </div>

      {/* Sticky Mobile Bar */}
      <div className="fixed bottom-0 inset-x-0 lg:hidden p-4 z-40">
         <div className="glass-card rounded-2xl p-2 flex items-center space-x-2 shadow-2xl">
             <div className="px-4 flex flex-col justify-center border-r border-glass-border">
                <span className="text-[10px] opacity-40 uppercase font-black">Price</span>
                <span className="font-display font-bold">{formatCurrency(product.price)}</span>
             </div>
             <button 
                onClick={() => addItem(product, quantity, selectedVariant, selectedModel)}
                className="flex-1 py-4 rounded-xl font-bold text-sm shadow-lg flex items-center justify-center space-x-2"
                style={{ backgroundColor: accentColor, color: '#0A0A0F' }}
             >
                <ShoppingBag className="w-4 h-4" />
                <span>ADD TO CART</span>
             </button>
         </div>
      </div>
    </div>
  );
}
