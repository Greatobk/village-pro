// API Configuration
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const API_ENDPOINTS = {
  AUTH: {
    SIGNUP: `${API_URL}/api/auth/signup`,
    LOGIN: `${API_URL}/api/auth/login`,
  },
  PRODUCTS: {
    GET_ALL: `${API_URL}/api/products`,
    CREATE: `${API_URL}/api/products`,
  },
  HEALTH: `${API_URL}/health`,
};

export default API_URL;
