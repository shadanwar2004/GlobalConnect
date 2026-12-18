
import axios from 'axios';

// PHP Backend API URL
const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance with base configuration
const API = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Create separate instance for public API calls
// No authentication token is added here.
const PublicAPI = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
// Add JWT token to authenticated requests.
API.interceptors.request.use(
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

// Response interceptor
// Handle authentication errors.
API.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Remove expired/invalid authentication data
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      // Redirect to authentication page
      window.location.href = '/auth';
    }

    return Promise.reject(error);
  }
);

export default API;
export { PublicAPI };

