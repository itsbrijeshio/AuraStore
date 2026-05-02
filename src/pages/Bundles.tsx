import { useVertical } from '../contexts/VerticalContext';
import { useCart } from '../contexts/CartContext';
import { BUNDLES, PRODUCTS } from '../data/mockData';
import { motion } from 'motion/react';
import { formatCurrency, cn } from '../lib/utils';
import { ShoppingBag, Zap, ArrowRight, Gift, Layers, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Bundles() {
  const { accentColor, setVertical } = useVertical();
  const { addItem } = useCart();
  const [activeVertical, setActiveVertical] = useState<'all' | 'mobile' | 'fashion' | 'mixed'>('all');

  useEffect(() => {
    setVertical(activeVertical === 'mixed' ? 'all' : activeVertical as any);
  }, [activeVertical, setVertical]);

  const filteredBundles = BUNDLES.filter(b => activeVertical === 'all' ? true : b.vertical === activeVertical);

  const [timeLeft, setTimeLeft] = useState('00:00:00');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const end = new Date(now.getTime() + 24 * 60 * 60 * 1000); // Mock 24h
      const diff = end.getTime() - now.getTime();
      
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);
      
      setTimeLeft(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const addBundleToCart = (bundle: typeof BUNDLES[0]) => {
    const bundleProducts = PRODUCTS.filter(p => bundle.productIds.includes(p.id));
    // In a real app, we might add a special "Bundle" item, 
    // but here we'll add individual items with a bundleId reference
    bundleProducts.forEach(p => {
      addItem(p, 1, undefined, undefined, true, bundle.id);
    });
  };

  return (
    <div className="min-h-screen bg-midnight pb-32">
      {/* Hero */}
      <section className="relative pt-24 pb-20 overflow-hidden text-center border-b border-glass-border mb-20">
         <div className="absolute inset-0 bg-(--accent) opacity-5 blur-[120px] -z-10" style={{ backgroundColor: accentColor }}></div>
         <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tighter mb-6">CURATED BUNDLES</h1>
            <p className="text-xl text-gray-400 mb-10">Smart combinations designed for your lifestyle. Save up to 30% when you buy as a set.</p>
            
            <div className="flex justify-center flex-wrap gap-2">
               {(['all', 'mobile', 'fashion', 'mixed'] as const).map(tab => (
                 <button
                    key={tab}
                    onClick={() => setActiveVertical(tab)}
                    className={cn(
                      "px-8 py-2 rounded-full text-xs font-bold uppercase tracking-widest border transition-all",
                      activeVertical === tab ? "accent-bg text-midnight accent-border" : "border-glass-border text-gray-400 hover:border-white/20"
                    )}
                    style={activeVertical === tab ? { backgroundColor: accentColor, borderColor: accentColor } : {}}
                 >
                   {tab}
                 </button>
               ))}
            </div>
         </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
           {filteredBundles.map(bundle => {
             const bundleProducts = PRODUCTS.filter(p => bundle.productIds.includes(p.id));
             const individualTotal = bundleProducts.reduce((acc, p) => acc + p.originalPrice, 0);
             const discountPerc = Math.round(((individualTotal - bundle.bundlePrice) / individualTotal) * 100);

             return (
               <motion.div 
                 key={bundle.id}
                 whileHover={{ y: -8 }}
                 className="glass-card rounded-[3rem] p-10 relative overflow-hidden flex flex-col h-full group"
               >
                  {bundle.isFlashDeal && (
                    <div className="absolute top-8 right-8 z-20 flex items-center space-x-2 px-4 py-2 bg-orange-500 rounded-full shadow-lg animate-pulse">
                       <Zap className="w-4 h-4 text-white fill-current" />
                       <span className="text-[10px] font-bold text-white uppercase tracking-tighter">Ends in {timeLeft}</span>
                    </div>
                  )}

                  <div className="flex-1">
                    <div className="aspect-[16/9] rounded-[2rem] overflow-hidden mb-10 bg-glass/20 relative">
                       <img src={bundle.image} alt={bundle.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                       <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 to-transparent flex items-end p-8">
                          <div>
                             <h2 className="text-3xl font-display font-extrabold tracking-tighter mb-1">{bundle.name}</h2>
                             <p className="text-gray-300 font-medium italic opacity-80">{bundle.tagline}</p>
                          </div>
                       </div>
                    </div>

                    <div className="space-y-6 mb-10">
                       <h3 className="text-xs font-bold uppercase tracking-[0.3em] opacity-40">What's Included</h3>
                       <div className="space-y-4">
                          {bundleProducts.map(p => (
                             <div key={p.id} className="flex justify-between items-center group/item hover:bg-white/5 p-3 rounded-2xl transition-colors">
                                <div className="flex items-center space-x-4">
                                   <div className="w-12 h-12 rounded-xl overflow-hidden bg-glass flex-shrink-0">
                                      <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                                   </div>
                                   <div>
                                      <p className="text-sm font-bold leading-tight">{p.name}</p>
                                      <p className="text-[10px] opacity-40 uppercase tracking-widest">{p.brand}</p>
                                   </div>
                                </div>
                                <span className="text-xs opacity-40 line-through">{formatCurrency(p.originalPrice)}</span>
                             </div>
                          ))}
                       </div>
                    </div>
                  </div>

                  <div className="mt-auto space-y-6 pt-10 border-t border-glass-border">
                     <div className="flex justify-between items-end">
                        <div className="space-y-1">
                           <p className="text-xs text-gray-500 line-through">Individual Total: {formatCurrency(individualTotal)}</p>
                           <p className="text-4xl font-display font-black" style={{ color: accentColor }}>{formatCurrency(bundle.bundlePrice)}</p>
                        </div>
                        <div className="px-4 py-2 bg-green-500/20 text-green-500 rounded-xl text-xl font-display font-black">
                           {discountPerc}% OFF
                        </div>
                     </div>
                     <button
                        onClick={() => addBundleToCart(bundle)}
                        className="w-full py-5 rounded-2xl font-bold text-lg shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-4"
                        style={{ backgroundColor: accentColor, color: '#0A0A0F' }}
                     >
                        <ShoppingBag className="w-5 h-5" />
                        <span>ADD BUNDLE TO CART</span>
                     </button>
                  </div>
               </motion.div>
             );
           })}
        </div>

        {/* Builder Hook */}
        <section className="mt-32">
           <div className="glass-card rounded-[3.5rem] p-16 relative overflow-hidden bg-gradient-to-tr from-midnight to-glass">
              <div className="absolute top-0 right-0 w-1/3 h-full bg-(--accent) opacity-5 blur-[120px]" style={{ backgroundColor: accentColor }}></div>
              <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
                 <div className="space-y-8">
                    <div className="w-20 h-20 bg-glass-border rounded-3xl flex items-center justify-center">
                       <Layers className="w-10 h-10" style={{ color: accentColor }} />
                    </div>
                    <h2 className="text-5xl font-display font-extrabold tracking-tighter">BUILD YOUR OWN BUNDLE</h2>
                    <p className="text-xl text-gray-400 max-w-md">Can't find the perfect set? Pick 3 or more items from any vertical and unlock exclusive tiered discounts.</p>
                    <div className="space-y-4">
                       <div className="flex items-center space-x-3 text-gray-300">
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                          <span>3 Items = 10% Discount</span>
                       </div>
                       <div className="flex items-center space-x-3 text-gray-300">
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                          <span>5+ Items = 25% Discount</span>
                       </div>
                    </div>
                    <button className="px-12 py-5 border-2 rounded-2xl font-bold uppercase tracking-widest transition-all hover:bg-white text-midnight bg-white">
                       Launch Bundle Builder
                    </button>
                 </div>
                 <div className="relative">
                    <div className="aspect-square glass-card rounded-[2.5rem] p-10 flex flex-col justify-center space-y-6">
                       {PRODUCTS.slice(0, 3).map((p, i) => (
                          <div key={p.id} className={cn("flex items-center space-x-6 p-4 rounded-3xl bg-white/5 border border-white/5 transform", i === 1 ? "translate-x-8" : "")}>
                             <div className="w-16 h-16 rounded-2xl bg-glass overflow-hidden"><img src={p.images[0]} className="w-full h-full object-cover" /></div>
                             <div>
                                <p className="font-bold">{p.name}</p>
                                <p className="text-xs opacity-40">{formatCurrency(p.price)}</p>
                             </div>
                          </div>
                       ))}
                       <div className="pt-6 border-t border-glass-border text-center">
                          <p className="text-3xl font-display font-extrabold tracking-tighter animate-pulse">Save ₹1,490 Today</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
}
