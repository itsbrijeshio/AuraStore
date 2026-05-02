import { motion } from 'motion/react';
import { Smartphone, ShoppingBag, ArrowRight, Zap, TrendingUp, Gift, Layers } from 'lucide-react';
import { useVertical } from '../contexts/VerticalContext';
import { PRODUCTS, BUNDLES } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
import { cn, formatCurrency } from '../lib/utils';
import { useState, useEffect } from 'react';

export default function Home() {
  const { vertical, setVertical, accentColor } = useVertical();
  const [activeTab, setActiveTab] = useState<'all' | 'mobile' | 'fashion'>('all');

  useEffect(() => {
    setVertical(activeTab);
  }, [activeTab, setVertical]);

  const featuredProducts = PRODUCTS.filter(p => activeTab === 'all' ? true : p.vertical === activeTab).slice(0, 6);
  const trendingProducts = PRODUCTS.filter(p => activeTab === 'all' ? true : p.vertical === activeTab).slice(2, 10);

  return (
    <div className="grid-dots">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex flex-col md:flex-row overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none overflow-hidden">
          <div className="text-[180px] md:text-[300px] font-black opacity-[0.03] rotate-90 tracking-[-0.1em] select-none">
            AURA
          </div>
        </div>

        {/* Left Vertical: Mobile */}
        <motion.div
           onMouseEnter={() => setActiveTab('mobile')}
           className={cn(
             "relative flex-1 group transition-all duration-1000 ease-in-out cursor-pointer overflow-hidden border-r border-white/5",
             activeTab === 'mobile' ? "md:flex-[1.8]" : "md:flex-1"
           )}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/20 to-transparent z-10 opacity-60"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#3B82F6]/10 blur-[120px] rounded-full"></div>
          
          <div className="relative z-20 h-full flex flex-col justify-center px-10 md:px-20 py-8 text-left">
            <motion.div 
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               className="space-y-6"
            >
              <span className="text-[#3B82F6] font-bold tracking-[0.3em] text-[10px] uppercase">Mobile Innovations</span>
              <h1 className="text-6xl md:text-8xl font-display font-extrabold leading-[0.85] tracking-tighter text-white">
                POWER<br/>YOUR<br/>DEVICE
              </h1>
              <p className="text-gray-400 max-w-xs font-medium leading-relaxed">Premium cases, high-speed charging, and immersive audio gear.</p>
              <Link
                to="/products?vertical=mobile"
                className="inline-block px-10 py-5 bg-[#3B82F6] text-white font-black uppercase tracking-widest text-[10px] hover:bg-blue-600 transition-all rounded-none w-fit"
              >
                Shop Tech
              </Link>
            </motion.div>
          </div>

          <div className="absolute right-[-40px] bottom-[10%] w-[280px] h-[360px] bg-gradient-to-t from-gray-800 to-gray-700 rounded-3xl shadow-2xl border border-white/10 rotate-12 transition-transform duration-1000 group-hover:rotate-6 flex items-center justify-center hidden lg:flex">
            <div className="w-12 h-1 bg-white/20 rounded-full mb-64"></div>
            <div className="absolute bottom-8 text-[8px] text-white/30 uppercase tracking-[0.5em] font-bold">Aura Tech Series</div>
          </div>
        </motion.div>

        {/* Right Vertical: Fashion */}
        <motion.div
           onMouseEnter={() => setActiveTab('fashion')}
           className={cn(
             "relative flex-1 group transition-all duration-1000 ease-in-out cursor-pointer overflow-hidden",
             activeTab === 'fashion' ? "md:flex-[1.8]" : "md:flex-1"
           )}
        >
          <div className="absolute inset-0 bg-gradient-to-bl from-[#C9A84C]/20 to-transparent z-10 opacity-60"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#C9A84C]/10 blur-[120px] rounded-full"></div>

          <div className="relative z-20 h-full flex flex-col justify-center px-10 md:px-20 py-8 text-left">
            <motion.div 
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               className="space-y-6"
            >
              <span className="text-[#C9A84C] font-bold tracking-[0.3em] text-[10px] uppercase">Style & Refinement</span>
              <h1 className="text-6xl md:text-8xl font-display font-extrabold leading-[0.85] tracking-tighter text-white">
                DEFINE<br/>YOUR<br/>LOOK
              </h1>
              <p className="text-gray-400 max-w-xs font-medium leading-relaxed">Refined watches, handcrafted bags, and iconic everyday essentials.</p>
              <Link
                to="/products?vertical=fashion"
                className="inline-block px-10 py-5 bg-[#C9A84C] text-midnight font-black uppercase tracking-widest text-[10px] hover:bg-[#b8983d] transition-all rounded-none w-fit"
              >
                Shop Style
              </Link>
            </motion.div>
          </div>

          <div className="absolute right-8 top-[15%] w-[240px] h-[240px] border-8 border-[#C9A84C]/10 rounded-full flex items-center justify-center hidden lg:flex">
             <div className="w-[180px] h-[180px] bg-midnight rounded-full border border-white/5 flex items-center justify-center relative shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-midnight to-sand/5"></div>
                <div className="w-1 h-32 bg-[#C9A84C] absolute top-2 origin-bottom rotate-45 z-10"></div>
                <div className="w-1 h-24 bg-white/20 absolute top-6 origin-bottom -rotate-12 z-10"></div>
                <div className="w-2 h-2 bg-white rounded-full z-20 shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
             </div>
          </div>
        </motion.div>
      </section>

      {/* Marquee */}
      <div className="bg-glass/50 backdrop-blur-sm border-y border-glass-border overflow-hidden py-4 whitespace-nowrap">
        <div className="flex animate-[marquee_30s_linear_infinite]">
          {Array(10).fill(null).map((_, i) => (
             <span key={i} className="mx-8 font-display font-bold text-xs uppercase tracking-[0.2em] opacity-60">
                FREE SHIPPING ₹499+ · AUTHENTIC BRANDS · COMBO DEALS · NEW DROPS EVERY WEEK · COD AVAILABLE
             </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Vertical Switcher */}
        <div className="flex justify-center mb-16">
          <div className="bg-glass p-1 rounded-2xl flex space-x-1">
            {(['all', 'mobile', 'fashion'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-8 py-3 rounded-xl font-bold transition-all text-sm uppercase tracking-widest",
                  activeTab === tab ? "bg-(--accent) text-midnight shadow-lg" : "hover:bg-white/5 text-gray-400"
                )}
                style={activeTab === tab ? { backgroundColor: accentColor } : {}}
              >
                {tab === 'all' ? 'All Access' : tab === 'mobile' ? 'Mobile' : 'Fashion'}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid - Featured */}
        <div className="mb-32">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] mb-2" style={{ color: accentColor }}>Curated Selection</h3>
              <h2 className="text-4xl font-display font-extrabold tracking-tighter">Featured Collection</h2>
            </div>
            <Link to="/products" className="group flex items-center space-x-2 text-sm font-bold opacity-60 hover:opacity-100 transition-opacity">
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[1200px] md:h-[700px]">
             {/* Main Large Bento Hero */}
             <motion.div 
               whileHover={{ scale: 0.99 }}
               className="md:col-span-2 md:row-span-2 glass-card rounded-[2.5rem] overflow-hidden relative group"
             >
                <img 
                  src={featuredProducts[0]?.images[0]} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 brightness-50"
                  alt="hero" 
                />
                <div className="absolute inset-0 p-10 flex flex-col justify-end">
                  <span className="mb-4 inline-block px-4 py-1 rounded-full bg-white/10 text-[10px] font-bold uppercase tracking-widest backdrop-blur-md border border-white/20">Editor's Choice</span>
                  <h4 className="text-5xl font-display font-extrabold tracking-tighter mb-4">{featuredProducts[0]?.name}</h4>
                  <p className="text-gray-300 max-w-sm mb-6 line-clamp-2">{featuredProducts[0]?.description}</p>
                  <Link 
                    to={`/products/${featuredProducts[0]?.id}`}
                    className="w-fit px-8 py-3 rounded-full font-bold text-sm bg-white text-midnight hover:scale-105 transition-transform"
                  >
                    View Detail — {formatCurrency(featuredProducts[0]?.price)}
                  </Link>
                </div>
             </motion.div>

             {/* Small Bento items */}
             {featuredProducts.slice(1, 5).map((product, i) => (
                <Link 
                  key={product.id}
                  to={`/products/${product.id}`}
                  className="glass-card rounded-[2.5rem] overflow-hidden relative group"
                >
                  <img 
                    src={product.images[0]} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-75"
                    alt="product" 
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-midnight to-transparent translate-y-4 group-hover:translate-y-0 transition-transform">
                    <p className="text-[10px] font-bold uppercase tracking-widest mb-1 opacity-60">{product.brand}</p>
                    <h5 className="font-display font-bold leading-tight line-clamp-1">{product.name}</h5>
                    <p className="font-display font-black text-lg mt-1" style={{ color: accentColor }}>{formatCurrency(product.price)}</p>
                  </div>
                </Link>
             ))}
          </div>
        </div>

        {/* Trending Marquee/Row */}
        <div className="mb-32">
           <div className="flex items-center space-x-4 mb-8">
              <div className="p-2 bg-orange-500/20 text-orange-500 rounded-lg"><TrendingUp className="w-5 h-5" /></div>
              <h2 className="text-3xl font-display font-extrabold tracking-tighter">Trending Now</h2>
           </div>
           <div className="flex overflow-x-auto pb-8 -mx-4 px-4 space-x-6 no-scrollbar snap-x">
              {trendingProducts.map(product => (
                <div key={product.id} className="w-72 flex-shrink-0 snap-start">
                   <ProductCard product={product} />
                </div>
              ))}
           </div>
        </div>

        {/* Bundles Section */}
        <section className="mb-32">
           <div className="glass-card rounded-[3rem] p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1/3 h-full bg-(--accent) opacity-10 blur-[150px] pointer-events-none" style={{ backgroundColor: accentColor }}></div>
              <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                 <div>
                    <h3 className="text-sm font-bold uppercase tracking-[0.4em] mb-4 opacity-60">Stack & Save</h3>
                    <h2 className="text-5xl font-display font-extrabold tracking-tighter mb-6">Aura Bundle Kits</h2>
                    <p className="text-xl text-gray-400 mb-10 max-w-md">Our experts curated these sets to complement your lifestyle. Get up to 30% off when you buy the collection.</p>
                    <Link to="/bundles" className="btn-accent inline-flex items-center space-x-3 px-10" style={{ backgroundColor: accentColor }}>
                       <span>Explore Bundles</span>
                       <ArrowRight className="w-5 h-5" />
                    </Link>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    {BUNDLES.slice(0, 2).map((bundle, i) => (
                       <div key={bundle.id} className={cn("glass-card p-6 rounded-[2rem] border-white/5", i % 2 !== 0 ? "mt-12" : "")}>
                          <div className="aspect-square rounded-2xl overflow-hidden mb-4">
                             <img src={bundle.image} className="w-full h-full object-cover" alt={bundle.name} />
                          </div>
                          <h4 className="font-display font-bold mb-1">{bundle.name}</h4>
                          <p className="text-xs text-gray-500 mb-4">{bundle.tagline}</p>
                          <p className="text-xl font-display font-black" style={{ color: accentColor }}>{formatCurrency(bundle.bundlePrice)}</p>
                       </div>
                    ))}
                 </div>
              </div>
           </div>
        </section>

        {/* Gift Finder Small Widget */}
        <div className="max-w-4xl mx-auto mb-32">
           <div className="glass-card rounded-full p-2 flex flex-col md:flex-row items-center border-white/10">
              <div className="p-4 flex items-center space-x-4 pl-8 border-r border-glass-border">
                 <Gift className="w-6 h-6 text-pink-500" />
                 <span className="font-bold whitespace-nowrap">Gift Finder</span>
              </div>
              <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 px-8 py-2">
                 <select className="bg-transparent text-sm border-none focus:ring-0">
                    <option>For Him</option>
                    <option>For Her</option>
                    <option>For Kids</option>
                 </select>
                 <select className="bg-transparent text-sm border-none focus:ring-0">
                    <option>Under ₹1,000</option>
                    <option>₹1k - ₹2k</option>
                    <option>Premium</option>
                 </select>
                 <Link to="/products" className="text-sm font-bold flex items-center space-x-2 justify-center" style={{ color: accentColor }}>
                    <span>Find Perfect Gift</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
              </div>
           </div>
        </div>

        {/* Brands */}
        <div className="py-20 border-t border-glass-border">
           <p className="text-center text-xs font-bold uppercase tracking-[0.5em] opacity-30 mb-12">Authorised Retailer of Global Icons</p>
           <div className="grid grid-cols-3 md:grid-cols-6 gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
              {['boAt', 'Spigen', 'Anker', 'Titan', 'Fossil', 'Puma'].map(brand => (
                <div key={brand} className="flex items-center justify-center font-display font-black text-2xl tracking-tighter italic">{brand}</div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
