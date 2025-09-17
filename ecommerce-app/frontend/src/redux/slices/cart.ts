import { createSlice } from '@reduxjs/toolkit';
import { CartItem, Product } from '../../types';

// Simple localStorage utilities
const storage = {
  get: (key: string) => {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } 
    catch { return null; }
  },
  set: (key: string, value: any) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } 
    catch { /* ignore */ }
  },
};

// Helper functions
const calculateTotals = (items: CartItem[]) => {
  // Ensure items is always an array
  const safeItems = Array.isArray(items) ? items : [];
  return {
    totalItems: safeItems.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: safeItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
  };
};

// Initial state
const initialState = {
  data: (() => {
    const stored = storage.get('cart');
    return Array.isArray(stored) ? stored : [];
  })(),
  loading: false,
  error: null as string | null,
};

// Cart slice
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: { payload: { product: Product; quantity?: number } }) => {
      const { product, quantity = 1 } = action.payload;
      const items = state.data;
      const existing = items.find((item: CartItem) => item._id === product._id);
      
      if (existing) {
        existing.quantity += quantity;
      } else {
        items.push({ ...product, quantity });
      }
      
      storage.set('cart', items);
    },

    removeItem: (state, action: { payload: string }) => {
      const id = action.payload;
      state.data = state.data.filter((item: CartItem) => item._id !== id);
      storage.set('cart', state.data);
    },

    updateQuantity: (state, action: { payload: { id: string; quantity: number } }) => {
      const { id, quantity } = action.payload;
      const item = state.data.find((item: CartItem) => item._id === id);
      
      if (item) {
        if (quantity <= 0) {
          state.data = state.data.filter((item: CartItem) => item._id !== id);
        } else {
          item.quantity = quantity;
        }
        storage.set('cart', state.data);
      }
    },

    clearCart: (state) => {
      state.data = [];
      storage.set('cart', []);
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

// Selectors
export const selectCart = (state: { cart: typeof initialState }) => state.cart;
export const selectItems = (state: { cart: typeof initialState }) => state.cart.data;
export const selectTotals = (state: { cart: typeof initialState }) => calculateTotals(state.cart.data);
export const selectItemCount = (id: string) => (state: { cart: typeof initialState }) => {
  const item = state.cart.data.find((item: CartItem) => item._id === id);
  return item?.quantity || 0;
};