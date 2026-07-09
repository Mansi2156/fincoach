/**
 * setupApi.js
 * All financial-setup API calls.
 * Cookie is sent automatically by the shared axios instance (withCredentials: true).
 */
import axiosInstance from './axios';

/**
 * GET /api/setup
 * Returns { exists: false, setup: null } or { exists: true, setup: { ... } }
 */
export const fetchSetupApi = () => axiosInstance.get('/setup');

/**
 * POST /api/setup
 * @param {{ monthlyIncome: number, fixedExpenses: Array<{title, amount}>, savingsGoal: number }} data
 */
export const createSetupApi = (data) => axiosInstance.post('/setup', data);

/**
 * PUT /api/setup
 * @param {{ monthlyIncome: number, fixedExpenses: Array<{title, amount}>, savingsGoal: number }} data
 */
export const updateSetupApi = (data) => axiosInstance.put('/setup', data);
