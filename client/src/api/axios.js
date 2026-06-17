/**
 * axios.js
 * Central Axios instance.
 *
 * KEY CHANGE: withCredentials: true
 *   — tells the browser to send and receive the HTTP-only JWT cookie
 *     on every request automatically. No manual token handling needed.
 *
 * REMOVED: localStorage token read/write from interceptors.
 * Authentication state is determined entirely by Redux (populated via
 * fetchProfile on app startup), not by a stored token.
 */
import axios from 'axios';

const axiosInstance = axios.create({
  baseURL:         import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  headers:         { 'Content-Type': 'application/json' },
  timeout:         10000,
  withCredentials: true, // send HTTP-only cookie on every request
});

// Request interceptor — no token injection needed; cookie is sent automatically
axiosInstance.interceptors.request.use(
  (config) => config,
  (error)  => Promise.reject(error)
);

// Response interceptor — surface errors; 401 is handled by Redux auth flow
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default axiosInstance;
