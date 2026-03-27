import axios from 'axios';

// Get base URL from environment or use relative path (works with Vite proxy)
const baseURL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('user')
      ? JSON.parse(localStorage.getItem('user')!).token
      : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for token refresh (if needed later)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      originalRequest.url?.includes('/api/')
    ) {
      // Token expired or invalid
      localStorage.removeItem('user');
      window.location.href = '/login';
      return Promise.reject(error);
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  register: (data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }) => api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

// Types
export interface Product {
  _id: string;
  nameAr: string;
  nameEn?: string;
  descriptionAr: string;
  descriptionEn?: string;
  price: number;
  discount?: number;
  stock: number;
  images: string[];
  category: string;
  rating: number;
  numReviews: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductsResponse {
  products: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CreateProductData {
  nameAr: string;
  nameEn?: string;
  descriptionAr: string;
  descriptionEn?: string;
  price: number;
  discount?: number;
  stock: number;
  images: string[];
  category: 'necklaces' | 'bracelets' | 'rings' | 'earrings' | 'bags' | 'scarves';
}

// Product API
export const productApi = {
  getProducts: (params?: {
    category?: string;
    featured?: boolean;
    page?: number;
    limit?: number;
    sort?: string;
  }) => api.get<ProductsResponse>('/products', { params }),
  getProduct: (id: string) => api.get<{ product: Product }>(`/products/${id}`),
  createProduct: (data: CreateProductData) => api.post<{ product: Product }>('/products', data),
  updateProduct: (id: string, data: Partial<CreateProductData>) => api.put<{ product: Product }>(`/products/${id}`, data),
  deleteProduct: (id: string) => api.delete<{ message: string }>(`/products/${id}`),
  getFeaturedProducts: () => api.get<Product[]>('/products/featured'),
};

// Order API
export const orderApi = {
  createOrder: (data: {
    items: Array<{
      product: string;
      name: string;
      image?: string;
      price: number;
      quantity: number;
    }>;
    shippingAddress: {
      name: string;
      phone: string;
      street: string;
      city: string;
    };
    paymentMethod: 'cash_on_delivery' | 'online';
  }) => api.post('/orders', data),
  getMyOrders: () => api.get('/orders/my'),
  getAllOrders: () => api.get('/orders'),
  getOrder: (id: string) => api.get(`/orders/${id}`),
  updateOrderStatus: (id: string, status: string) =>
    api.put(`/orders/${id}/status`, { status }),
};

// Type exports (optional, for TypeScript users)
export type AuthRegisterData = Parameters<typeof authApi.register>[0];
export type AuthLoginData = Parameters<typeof authApi.login>[0];
export type ProductFilters = Parameters<typeof productApi.getProducts>[0];
export type OrderCreateData = Parameters<typeof orderApi.createOrder>[0];
