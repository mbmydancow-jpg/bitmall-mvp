import axios from 'axios';
import config from './config';

// Centralized Axios instance
const api = axios.create({
  baseURL: config.API_BASE_URL,
});

// Attach token if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers['x-auth-token'] = token;
  }
  return config;
});

export default api;
