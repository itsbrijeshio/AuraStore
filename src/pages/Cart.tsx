import { useCart } from '../contexts/CartContext';
import { useVertical } from '../contexts/VerticalContext';
import { formatCurrency, cn } from '../lib/utils';
import { Trash2, Plus, Minus, ArrowRight, ShoppingCart, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Cart() {
  const { state, removeItem, updateQuantity, subtotal, totalItems } = useCart();
  const { accentColor } = useVertical();

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-midnight flex flex-col items-center justify-center p-8 space-y-8">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-32 h-32 bg-glass rounded-[2rem] flex items-center justify-center"
        >
          <ShoppingCart className="w-16 h-16 opacity-10" />
        </motion.div>
        <div className="text-center space-y-4">
           <h1 className="text-4xl font-display font-extrabold tracking-tighter">YOUR CART IS EMPTY</h1>
           <p className="text-gray-400 max-w-xs mx-auto">Looks like you haven't added any accessories yet. Let's find something for you.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-md">
           <Link to="/products?vertical=mobile" className="flex items-center justify-center p-6 glass-card rounded-[2rem] hover:bg-blue-500/10 transition-colors group">
              <span className="font-bold text-sm tracking-[0.2em] font-display">TECH ESSENTIALS</span>
              <ArrowRight className="w-4 h-4 ml-4 group-hover:translate-x-2 transition-transform" />
           </Link>
           <Link to="/products?vertical=fashion" className="flex items-center justify-center p-6 glass-card rounded-[2rem] hover:bg-yellow-500/10 transition-colors group">
              <span className="font-bold text-sm tracking-[0.2em] font-display">STYLE ESSENTIALS</span>
              <ArrowRight className="w-4 h-4 ml-4 group-hover:translate-x-2 transition-transform" />
           </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-midnight pt-20 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-display font-extrabold tracking-tighter mb-16">CHOOSE YOUR AURA</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-8">
            {state.items.map((item) => (
              <motion.div 
                layout
                key={item.cartId}
                className="glass-card rounded-[2.5rem] p-8 flex flex-col md:flex-row items-center md:space-x-8 gap-8"
              >
                <div className="w-40 h-40 bg-glass rounded-[2rem] overflow-hidden flex-shrink-0">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 space-y-4 w-full">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40">{item.product.brand}</span>
                      <h3 className="text-2xl font-display font-bold leading-tight">{item.product.name}</h3>
                      {(item.variant || item.model) && (
                        <p className="text-sm text-gray-400 mt-1 capitalize">
                          {item.variant} {item.model ? `• ${item.model}` : ''}
                        </p>
                      )}
                    </div>
                    <button onClick={() => removeItem(item.cartId)} className="p-3 hover:bg-red-500/10 text-red-500 rounded-full transition-colors">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex flex-col md:flex-row justify-between items-end md:items-center pt-4 border-t border-glass-border">
                     <div className="flex items-center space-x-6 bg-glass p-2 rounded-2xl">
                        <button onClick={() => updateQuantity(item.cartId, item.quantity - 1)} className="p-2 hover:bg-white/10 rounded-xl"><Minus className="w-4 h-4" /></button>
                        <span className="font-display font-black text-xl w-8 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.cartId, item.quantity + 1)} className="p-2 hover:bg-white/10 rounded-xl"><Plus className="w-4 h-4" /></button>
                     </div>
                     <p className="text-3xl font-display font-extrabold tracking-tighter pt-4 md:pt-0">{formatCurrency(item.product.price * item.quantity)}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            <div className="glass-card rounded-[2.5rem] p-10 mt-12 bg-gradient-to-r from-glass to-transparent">
               <h4 className="text-sm font-bold uppercase tracking-widest mb-6 opacity-30">Aura Trust Guarantee</h4>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { icon: ShieldCheck, title: "Secure Checkout", sub: "AES-256 Encryption" },
                    { icon: Truck, title: "Free Express Shipping", sub: "Orders over ₹499" },
                    { icon: RotateCcw, title: "Easy 7-Day Returns", sub: "No questions asked" }
                  ].map((item, i) => (
                    <div key={i} className="flex space-x-4 items-center">
                       <item.icon className="w-8 h-8 opacity-40 shrink-0" />
                       <div>
                          <p className="text-sm font-bold">{item.title}</p>
                          <p className="text-[10px] opacity-40 uppercase tracking-tighter">{item.sub}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          <aside className="space-y-8 h-fit lg:sticky lg:top-32">
             <div className="glass-card rounded-[3rem] p-10 space-y-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-(--accent) opacity-10 blur-3xl" style={{ backgroundColor: accentColor }}></div>
                <h3 className="text-2xl font-display font-bold">Order Summary</h3>
                
                <div className="space-y-4">
                   <div className="flex justify-between text-gray-400">
                      <span>Subtotal ({totalItems} items)</span>
                      <span>{formatCurrency(subtotal)}</span>
                   </div>
                   <div className="flex justify-between text-gray-400">
                      <span>Shipping</span>
                      <span className="text-green-500 uppercase font-black text-xs">FREE</span>
                   </div>
                   <div className="flex justify-between text-gray-400">
                      <span>Taxes & GST</span>
                      <span>Calculated at Checkout</span>
                   </div>
                   <hr className="border-glass-border" />
                   <div className="flex justify-between items-end pt-4">
                      <span className="text-lg font-bold">Total</span>
                      <span className="text-4xl font-display font-black tracking-tighter">{formatCurrency(subtotal)}</span>
                   </div>
                </div>

                <div className="space-y-4">
                   <div className="relative">
                      <input 
                        type="text" 
                        placeholder="ENTER PROMO CODE" 
                        className="w-full bg-glass border border-glass-border px-6 py-4 rounded-2xl text-xs font-bold focus:ring-1 focus:ring-(--accent) outline-none transition-all uppercase tracking-[0.2em]" 
                        style={{'--accent': accentColor} as any}
                      />
                      <button className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-black uppercase tracking-widest accent-text">Apply</button>
                   </div>
                   <button 
                     className="w-full py-6 rounded-3xl font-bold text-lg shadow-2xl transition-all active:scale-95 group"
                     style={{ backgroundColor: accentColor, color: '#0A0A0F' }}
                   >
                     <span>PROCEED TO CHECKOUT</span>
                   </button>
                   <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest font-bold">Secure Transactions with Razorpay & Stripe</p>
                </div>
             </div>

             <div className="glass-card rounded-[2.5rem] p-8 border-green-500/20 bg-green-500/5">
                <div className="flex items-center space-x-4 mb-2">
                   <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                   <h4 className="text-sm font-bold text-green-500 uppercase tracking-widest">Saving Opportunity</h4>
                </div>
                <p className="text-xs text-gray-300">You are saving <span className="text-green-400 font-bold">{formatCurrency(subtotal * 0.2)}</span> on this order with current brand discounts!</p>
             </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
