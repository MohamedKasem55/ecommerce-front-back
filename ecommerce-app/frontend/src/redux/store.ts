import { configureStore } from '@reduxjs/toolkit';

// Import simplified reducers
import auth from './slices/auth';
import cart from './slices/cart';

// Minimal store setup
export const store = configureStore({
  reducer: { auth, cart },
  
  // Disable serializable check for simplicity
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;