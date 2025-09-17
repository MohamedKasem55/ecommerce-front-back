import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from './store';
import { login, register, logout, setAuth, reset as authReset, getProfile, updateProfile } from './slices/auth';
import { addItem, removeItem, updateQuantity, clearCart } from './slices/cart';
import * as authSelectors from './slices/auth';
import * as cartSelectors from './slices/cart';

// Base hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector = <T>(selector: (state: RootState) => T) => useSelector(selector);

// Auto-generated hooks for each slice
export const useAuth = () => {
  const dispatch = useAppDispatch();
  const auth = useAppSelector(authSelectors.selectAuth);
  const user = useAppSelector(authSelectors.selectUser);
  const isAuthenticated = useAppSelector(authSelectors.selectIsAuthenticated);
  
  return {
    // State
    ...auth,
    user,
    isAuthenticated,
    
    // Actions - auto-bound to dispatch
    login: (credentials: any) => dispatch(login(credentials)),
    register: (data: any) => dispatch(register(data)),
    logout: () => dispatch(logout()),
    setAuth: (data: any) => dispatch(setAuth(data)),
    reset: () => dispatch(authReset()),
    getProfile: () => dispatch(getProfile()),
    updateProfile: (data: any) => dispatch(updateProfile(data)),
  };
};

export const useCart = () => {
  const dispatch = useAppDispatch();
  const cart = useAppSelector(cartSelectors.selectCart);
  const items = useAppSelector(cartSelectors.selectItems);
  const totals = useAppSelector(cartSelectors.selectTotals);
  
  return {
    // State
    ...cart,
    items,
    ...totals,
    
    // Actions - auto-bound to dispatch
    add: (product: any, quantity?: number) => dispatch(addItem({ product, quantity })),
    remove: (id: string) => dispatch(removeItem(id)),
    updateItem: (id: string, quantity: number) => dispatch(updateQuantity({ id, quantity })),
    clear: () => dispatch(clearCart()),
    getCount: (id: string) => items.find((item: any) => item._id === id)?.quantity || 0,
  };
};
