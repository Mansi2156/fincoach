/**
 * authApi.js
 * All authentication-related API calls.
 * Axios is configured with `withCredentials: true` so the browser
 * automatically sends / receives the HTTP-only cookie set by the server.
 */
import axiosInstance from './axios';

/**
 * POST /auth/register
 * @param {{ firstName, lastName, email, password }} data
 */
export const registerApi = (data) =>
  axiosInstance.post('/auth/register', {
    firstName: data.firstName,
    lastName:  data.lastName,
    email:     data.email,
    password:  data.password,
  });

/**
 * POST /auth/login
 * Server sets an HTTP-only cookie on success.
 * @param {{ email, password }} data
 */
export const loginApi = (data) =>
  axiosInstance.post('/auth/login', {
    email:    data.email,
    password: data.password,
  });

/**
 * POST /auth/logout
 * Server clears the HTTP-only cookie.
 */
export const logoutApi = () =>
  axiosInstance.post('/auth/logout');

/**
 * GET /auth/profile
 * Returns the authenticated user from the session cookie.
 * Used on app startup to rehydrate Redux auth state.
 */
export const fetchProfileApi = () =>
  axiosInstance.get('/auth/profile');
