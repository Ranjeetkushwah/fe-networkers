import axios from 'axios';
import { safeStorage } from '@/utils/storage';

// Get the base API url from environment variables or default to localhost:3001
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Create a configured Axios instance
export const axiosClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request Interceptor: Inject JWT token safely in Next.js client-side execution context
axiosClient.interceptors.request.use(
  (config) => {
    const token = safeStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Unwrap response data & handle standardized API errors
axiosClient.interceptors.response.use(
  (response) => {
    // Return the core payload data for easier consumption in components
    return response.data;
  },
  (error) => {
    // standard error extraction
    const apiError = {
      message: error.response?.data?.message || 'An unexpected error occurred. Please try again.',
      status: error.response?.status || 500,
      details: error.response?.data || null,
    };

    // If 401 Unauthorized occurs on the client, clear credentials and redirect to login
    if (apiError.status === 401 && typeof window !== 'undefined') {
      const currentPath = window.location.pathname;
      // Prevent infinite redirect loops if we are already on auth pages
      if (!currentPath.includes('/login') && !currentPath.includes('/register')) {
        safeStorage.removeItem('token');
        safeStorage.removeItem('user');
        window.location.href = `/login?redirect=${encodeURIComponent(currentPath)}`;
      }
    }

    return Promise.reject(apiError);
  }
);

export default axiosClient;
