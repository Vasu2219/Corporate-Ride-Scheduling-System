import axios from 'axios';
import { toast } from 'react-toastify';
import { mockUserData, userHelpers } from './mock';

// Check if we're in development mode and should use mock data
const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true' || import.meta.env.NODE_ENV === 'development';

// Create an Axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
      toast.error('Session expired. Please login again.');
    } else if (error.response?.data?.message) {
      toast.error(error.response.data.message);
    } else {
      toast.error('An error occurred. Please try again.');
    }
    return Promise.reject(error);
  }
);

// Auth services
export const authService = {
  login: async (email, password) => {
    if (USE_MOCK_DATA) {
      // Mock login implementation
      const result = userHelpers.validateCredentials(email, password);
      if (result.success) {
        localStorage.setItem('token', result.tokens.accessToken);
        localStorage.setItem('user', JSON.stringify(result.user));
        return {
          token: result.tokens.accessToken,
          user: result.user
        };
      } else {
        throw new Error(result.message);
      }
    } else {
      // Real API call
      const response = await api.post('/auth/login', { email, password });
      if (response.data.data?.token) {
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.data.user));
        return {
          token: response.data.data.token,
          user: response.data.data.user
        };
      }
      return response.data;
    }
  },

  signup: async (userData) => {
    if (USE_MOCK_DATA) {
      // Mock signup implementation
      try {
        // Check if user already exists
        const existingUser = userHelpers.findUserByEmail(userData.email);
        if (existingUser) {
          throw new Error('User with this email already exists');
        }

        // Create new user
        const newUser = userHelpers.createUser({
          ...userData,
          role: 'user'
        });

        // Add credentials for login
        mockUserData.authData.credentials.push({
          email: userData.email,
          password: userData.password,
          userId: newUser.id,
          role: 'user'
        });

        return {
          success: true,
          message: 'Account created successfully',
          user: newUser
        };
      } catch (error) {
        throw new Error(error.message || 'Failed to create account');
      }
    } else {
      // Real API call
      const response = await api.post('/auth/register', userData);
      return response.data;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
};

// Ride services
export const rideService = {
  getUserRides: async (userId) => {
    const response = await api.get(`/rides/user/${userId}`);
    return response.data;
  },

  bookRide: async (rideData) => {
    const response = await api.post('/rides', rideData);
    return response.data;
  },

  deleteRide: async (rideId) => {
    const response = await api.delete(`/rides/${rideId}`);
    return response.data;
  },
};

// Admin services
export const adminService = {
  getAllRides: async () => {
    const response = await api.get('/admin/rides');
    return response.data;
  },

  approveRide: async (rideId) => {
    const response = await api.put(`/admin/rides/${rideId}/approve`);
    return response.data;
  },

  rejectRide: async (rideId) => {
    const response = await api.put(`/admin/rides/${rideId}/reject`);
    return response.data;
  },

  getAnalytics: async () => {
    const response = await api.get('/admin/analytics');
    return response.data;
  },
};

export default api;
