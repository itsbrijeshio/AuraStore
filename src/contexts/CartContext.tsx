import { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { CartItem, Product } from '../types';

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { cartId: string; quantity: number } }
  | { type: 'CLEAR_CART' };

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

const CartContext = createContext<{
  state: CartState;
  addItem: (product: Product, quantity: number, variant?: string, model?: string, isBundle?: boolean, bundleId?: string) => void;
  removeItem: (cartId: string) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  clearCart: () => void;
  setIsOpen: (isOpen: boolean) => void;
  totalItems: number;
  subtotal: number;
} | null>(null);

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM':
      const existingItem = state.items.find(
        (item) =>
          item.productId === action.payload.productId &&
          item.variant === action.payload.variant &&
          item.model === action.payload.model &&
          item.bundleId === action.payload.bundleId
      );

      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.cartId === existingItem.cartId
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
        };
      }
      return { ...state, items: [...state.items, action.payload] };
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((item) => item.cartId !== action.payload) };
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map((item) =>
          item.cartId === action.payload.cartId
            ? { ...item, quantity: Math.max(1, action.payload.quantity) }
            : item
        ),
      };
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      return state;
  }
};

const STORAGE_KEY = 'aura_cart';

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [], isOpen: false }, (initial) => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...initial, items: JSON.parse(saved) } : initial;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  }, [state.items]);

  const addItem = (product: Product, quantity: number, variant?: string, model?: string, isBundle?: boolean, bundleId?: string) => {
    const cartId = `${product.id}-${variant || ''}-${model || ''}-${bundleId || ''}`;
    dispatch({
      type: 'ADD_ITEM',
      payload: { cartId, productId: product.id, product, quantity, variant, model, isBundle, bundleId },
    });
    setIsOpen(true);
  };

  const removeItem = (cartId: string) => dispatch({ type: 'REMOVE_ITEM', payload: cartId });
  const updateQuantity = (cartId: string, quantity: number) =>
    dispatch({ type: 'UPDATE_QUANTITY', payload: { cartId, quantity } });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });
  const setIsOpen = (isOpen: boolean) => (state.isOpen = isOpen); // This is a bit hacky, normally we'd use another state

  const totalItems = state.items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = state.items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  // Re-define setIsOpen properly
  const [isOpen, setIsOpenState] = useReducer((_: boolean, action: boolean) => action, false);

  return (
    <CartContext.Provider
      value={{
        state: { ...state, isOpen },
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        setIsOpen: setIsOpenState,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
