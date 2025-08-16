import api from './api';

const authService = {
  login: async (email, password) => {
    return await api.post('/users/login', { email, password });
  },
  
  register: async (userData) => {
    return await api.post('/users/register', userData);
  },
  
  verifyEmail: async (token) => {
    return await api.get(`/users/verify-email/${token}`);
  },
  
  getCurrentUser: async () => {
    return await api.get('/users/me');
  }
};

export default authService;