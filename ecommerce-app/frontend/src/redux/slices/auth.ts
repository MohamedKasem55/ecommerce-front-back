import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authAPI } from '../../services/api';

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
  remove: (key: string) => {
    try { localStorage.removeItem(key); } 
    catch { /* ignore */ }
  },
};

// Simple async thunks
export const login = createAsyncThunk('auth/login', async (credentials: any) => {
  const response = await authAPI.login(credentials);
  return response.data; // Return the data from the response
});

export const register = createAsyncThunk('auth/register', async (userData: any) => {
  const response = await authAPI.register(userData);
  return response.data; // Return the data from the response
});
export const getProfile = createAsyncThunk('auth/profile', async () => {
  const response = await authAPI.getProfile();
  return response.data;
});

export const updateProfile = createAsyncThunk('auth/update', async (profileData: any) => {
  const response = await authAPI.updateProfile(profileData);
  return response.data;
});

// Initial state - ensure consistent structure
const getInitialAuthData = () => {
  const storedAuth = storage.get('auth');
  const storedToken = storage.get('token');
  
  if (storedAuth && storedAuth.user && storedAuth.token) {
    return storedAuth;
  } else if (storedToken) {
    // If we have a token but no user data, we'll load the user later
    return { user: null, token: storedToken };
  }
  
  return { user: null, token: null };
};

const initialState = {
  data: getInitialAuthData(),
  loading: false,
  error: null as string | null,
};

// Auth slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.data = { user: null, token: null };
      storage.remove('auth');
      storage.remove('token');
    },
    setAuth: (state, action) => {
      const authData = {
        user: action.payload.user,
        token: action.payload.token
      };
      state.data = authData;
      storage.set('auth', authData);
      if (action.payload.token) {
        storage.set('token', action.payload.token);
      }
    },
    reset: (state) => {
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Handle all async thunks generically
    [login, register, getProfile, updateProfile].forEach(thunk => {
      builder
        .addCase(thunk.pending, (state) => {
          state.loading = true;
          state.error = null;
        })
        .addCase(thunk.fulfilled, (state, action) => {
          state.loading = false;
          state.error = null;
          // Auto-save auth data for login/register
          if (thunk === login || thunk === register) {
            const payload = action.payload as any;
            const authData = {
              user: payload.user,
              token: payload.token
            };
            state.data = authData;
            storage.set('auth', authData);
            if (payload.token) {
              storage.set('token', payload.token);
            }
          }
          // Update profile data
          if (thunk === getProfile) {
            // Handle the { user: {...} } response from backend
            const userData = (action.payload as any).user || action.payload;
            const authData = {
              user: userData,
              token: state.data.token // Keep existing token
            };
            state.data = authData;
            storage.set('auth', authData);
          }
          if (thunk === updateProfile) {
            const userData = (action.payload as any).user;
            const authData = {
              user: userData,
              token: state.data.token // Keep existing token
            };
            state.data = authData;
            storage.set('auth', authData);
          }
        })
        .addCase(thunk.rejected, (state, action) => {
          state.loading = false;
          state.error = action.error.message || 'Something went wrong';
        });
    });
  },
});

export const { logout, setAuth, reset } = authSlice.actions;
export default authSlice.reducer;

// Selectors
export const selectAuth = (state: { auth: typeof initialState }) => state.auth;
export const selectUser = (state: { auth: typeof initialState }) => state.auth.data.user;
export const selectIsAuthenticated = (state: { auth: typeof initialState }) => !!state.auth.data.token;