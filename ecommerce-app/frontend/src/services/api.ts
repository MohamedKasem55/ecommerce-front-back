import axios, { AxiosResponse } from 'axios';
import { User, Product, Order, LoginCredentials, RegisterData, ProductFilters, Category } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('auth');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData: RegisterData): Promise<AxiosResponse<{ user: User; token: string }>> => 
    api.post('/auth/register', userData),
  login: (credentials: LoginCredentials): Promise<AxiosResponse<{ user: User; token: string }>> => 
    api.post('/auth/login', credentials),
  getProfile: (): Promise<AxiosResponse<{ user: User }>> => 
    api.get('/auth/me'),
  updateProfile: (profileData: any): Promise<AxiosResponse<{ user: User }>> => 
    api.put('/auth/profile', profileData),
};

// Products API
export const productsAPI = {
  getProducts: (params?: ProductFilters): Promise<AxiosResponse<{ 
    products: Product[]; 
    totalPages: number; 
    currentPage: number;
    totalProducts: number;
  }>> => 
    api.get('/products', { params }),
  getProduct: (id: string): Promise<AxiosResponse<Product>> => 
    api.get(`/products/${id}`),
  getFeaturedProducts: (): Promise<AxiosResponse<Product[]>> => 
    api.get('/products/featured'),
  getCategories: (): Promise<AxiosResponse<Category[]>> => 
    api.get('/categories'),
  getBrands: (): Promise<AxiosResponse<string[]>> => 
    api.get('/products/brands'),
};

// Orders API
export const ordersAPI = {
  createOrder: (orderData: any): Promise<AxiosResponse<Order>> => 
    api.post('/orders', orderData),
  getMyOrders: (): Promise<AxiosResponse<Order[]>> => 
    api.get('/orders/myorders'),
  getOrder: (id: string): Promise<AxiosResponse<Order>> => 
    api.get(`/orders/${id}`),
  updateOrderToPaid: (id: string, paymentResult: any): Promise<AxiosResponse<Order>> => 
    api.put(`/orders/${id}/pay`, paymentResult),
};

export default api;