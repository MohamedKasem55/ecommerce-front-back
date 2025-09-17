// Base Types
export interface BaseEntity {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

// User Types
export interface User extends BaseEntity {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other' | 'prefer-not-to-say';
  role: 'user' | 'admin';
  avatar?: string;
  addresses?: Address[];
  preferences?: UserPreferences;
}

// Address Types
export interface Address extends BaseEntity {
  type: 'home' | 'work' | 'other';
  firstName: string;
  lastName: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
  isDefault: boolean;
}

// User Preferences
export interface UserPreferences {
  emailNotifications: boolean;
  smsNotifications: boolean;
  marketingEmails: boolean;
  orderUpdates: boolean;
  newsletter: boolean;
}

// Profile Update Types
export interface UpdateProfileData {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other' | 'prefer-not-to-say';
  currentPassword?: string;
  newPassword?: string;
  preferences?: Partial<UserPreferences>;
}

// Category Types
export interface Category extends BaseEntity {
  name: string;
  slug: string;
  description?: string;
  image?: string;
  isActive: boolean;
  parentCategory?: string | Category;
}

// Product Types
export interface Review extends BaseEntity {
  user: string | User;
  rating: number;
  comment: string;
}

export interface Product extends BaseEntity {
  name: string;
  description: string;
  price: number;
  category: string | Category;
  brand: string;
  countInStock: number;
  image: string;
  images: string[];
  rating: number;
  numReviews: number;
  reviews: Review[];
  featured: boolean;
}

// Cart Types
export interface CartItem extends Product {
  quantity: number;
}

// Order Types
export interface OrderItem {
  product: string | Product;
  quantity: number;
  price: number;
}

export interface ShippingAddress {
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface Order extends BaseEntity {
  user: string | User;
  orderItems: OrderItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  itemsPrice: number;
  shippingPrice: number;
  taxPrice: number;
  totalPrice: number;
  isPaid: boolean;
  paidAt?: string;
  isDelivered: boolean;
  deliveredAt?: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
}

// Product Filter Types
export interface ProductFilters {
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sortBy?: 'price' | 'rating' | 'createdAt' | 'name';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

// Auth Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}