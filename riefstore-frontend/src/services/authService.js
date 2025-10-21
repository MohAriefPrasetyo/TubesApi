import api from './api';

export const authService = {
  // Login user
  login: async (credentials) => {
    console.log('=== FRONTEND LOGIN ATTEMPT ===');
    console.log('Credentials:', credentials);
    console.log('API Base URL:', api.defaults.baseURL);
    
    try {
      console.log('Sending POST request to /auth/login...');
      const response = await api.post('/auth/login', credentials);
      console.log('Raw response:', response);
      console.log('Response data:', response.data);
      
      if (response.data && response.data.success) {
        const { token, user } = response.data.data;
        console.log('Saving token and user...');
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        console.log('Token saved:', !!token);
        console.log('User saved:', user.name);
        return response.data;
      } else {
        console.log('Login failed:', response.data);
        return response.data;
      }
    } catch (error) {
      console.error('=== LOGIN ERROR ===');
      console.error('Error object:', error);
      console.error('Error response:', error.response);
      console.error('Error message:', error.message);
      throw error;
    }
  },

  // Register user
  register: async (userData) => {
    console.log('📝 Register attempt:', userData);
    try {
      const response = await api.post('/auth/register', userData);
      console.log('✅ Register response:', response.data);
      if (response.data.success) {
        console.log('👤 User registered successfully:', response.data.data.user.name);
        // Don't auto-login after register, let user login manually
      }
      return response.data;
    } catch (error) {
      console.error('❌ Register error:', error);
      throw error;
    }
  },

  // Logout user
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  },

  // Get user profile
  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    console.log('🔍 Auth check - Token:', !!token, 'User:', !!user);
    return !!(token && user);
  },

  // Get current user
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
};