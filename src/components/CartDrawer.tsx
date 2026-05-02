import { Smartphone, ShoppingBag, X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useVertical } from '../contexts/VerticalContext';
import { motion, AnimatePresence } from 'motion/react';
import { formatCurrency } from '../lib/utils';
import { Link } from 'react-router-dom';

export default function CartDrawer() {
  const { state, setIsOpen, removeItem, updateQuantity, subtotal, totalItems } = useCart();
  const { accentColor } = useVertical();

  return (
    <AnimatePresence>
      {state.isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-midnight/60 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-midnight border-l border-glass-border z-[70] flex flex-col shadow-2xl"
          >
            <div className="p-6 border-b border-glass-border flex justify-between items-center">
              <h2 className="text-xl font-display font-bold">Your Cart ({totalItems})</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-glass rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {state.items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-glass rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-10 h-10 opacity-30" />
                  </div>
                  <p className="text-gray-400">Your cart is empty.</p>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="btn-accent px-8"
                    style={{ backgroundColor: accentColor }}
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                state.items.map((item) => (
                  <div key={item.cartId} className="flex space-x-4">
                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-glass flex-shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xs opacity-50 uppercase tracking-widest">{item.product.brand}</p>
                          <h3 className="text-sm font-medium leading-tight">{item.product.name}</h3>
                          {(item.variant || item.model) && (
                            <p className="text-xs text-gray-400 mt-1">
                              {item.variant} {item.model ? `• ${item.model}` : ''}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => removeItem(item.cartId)}
                          className="p-1 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex justify-between items-end mt-2">
                        <div className="flex items-center space-x-2 bg-glass rounded-lg p-1">
                          <button
                            onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                            className="p-1 hover:bg-white/10 rounded"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-mono w-4 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                            className="p-1 hover:bg-white/10 rounded"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <p className="font-bold">{formatCurrency(item.product.price * item.quantity)}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {state.items.length > 0 && (
              <div className="p-6 border-t border-glass-border bg-glass/20 space-y-4">
                <div className="flex justify-between items-center text-lg">
                  <span className="font-medium">Subtotal</span>
                  <span className="font-display font-bold text-2xl">{formatCurrency(subtotal)}</span>
                </div>
                <p className="text-xs text-gray-400 text-center">Shipping and taxes calculated at checkout.</p>
                <div className="grid grid-cols-2 gap-4">
                  <Link
                    to="/cart"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center py-4 border border-glass-border rounded-xl font-bold hover:bg-glass transition-colors"
                  >
                    View Cart
                  </Link>
                  <button
                    className="flex items-center justify-center py-4 rounded-xl font-bold transition-all active:scale-95"
                    style={{ backgroundColor: accentColor, color: '#0A0A0F' }}
                  >
                    Checkout
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
