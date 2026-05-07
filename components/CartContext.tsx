'use client';

import { createContext, useContext, useReducer, useCallback, useEffect, type ReactNode } from 'react';

interface CartItem {
  variantId: string;
  productTitle: string;
  productHandle: string;
  variantTitle: string;
  price: number;
  quantity: number;
  image: string | null;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

type CartAction =
  | { type: 'ADD_ITEM'; item: CartItem }
  | { type: 'UPDATE_QUANTITY'; variantId: string; quantity: number }
  | { type: 'REMOVE_ITEM'; variantId: string }
  | { type: 'TOGGLE_DRAWER'; isOpen?: boolean }
  | { type: 'CLEAR' };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find((i) => i.variantId === action.item.variantId);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.variantId === action.item.variantId ? { ...i, quantity: i.quantity + action.item.quantity } : i
          ),
        };
      }
      return { ...state, items: [...state.items, action.item] };
    }
    case 'UPDATE_QUANTITY':
      if (action.quantity <= 0) {
        return { ...state, items: state.items.filter((i) => i.variantId !== action.variantId) };
      }
      return {
        ...state,
        items: state.items.map((i) => (i.variantId === action.variantId ? { ...i, quantity: action.quantity } : i)),
      };
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((i) => i.variantId !== action.variantId) };
    case 'TOGGLE_DRAWER':
      return { ...state, isOpen: action.isOpen ?? !state.isOpen };
    case 'CLEAR':
      return { ...state, items: [] };
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  isOpen: boolean;
  addItem: (item: CartItem) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  toggleDrawer: (isOpen?: boolean) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const CART_STORAGE_KEY = 'jnf-cart';

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], isOpen: false });

  // Load from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        const items = JSON.parse(stored) as CartItem[];
        items.forEach((item) => dispatch({ type: 'ADD_ITEM', item }));
      }
    } catch { /* ignore */ }
  }, []);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
    } catch { /* ignore */ }
  }, [state.items]);

  const addItem = useCallback((item: CartItem) => dispatch({ type: 'ADD_ITEM', item }), []);
  const updateQuantity = useCallback((variantId: string, quantity: number) => dispatch({ type: 'UPDATE_QUANTITY', variantId, quantity }), []);
  const removeItem = useCallback((variantId: string) => dispatch({ type: 'REMOVE_ITEM', variantId }), []);
  const toggleDrawer = useCallback((isOpen?: boolean) => dispatch({ type: 'TOGGLE_DRAWER', isOpen }), []);
  const clear = useCallback(() => dispatch({ type: 'CLEAR' }), []);

  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items: state.items, itemCount, subtotal, isOpen: state.isOpen, addItem, updateQuantity, removeItem, toggleDrawer, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
