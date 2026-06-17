/**
 * store/index.js
 * Redux Toolkit store configuration.
 * Combine additional slice reducers here as the app grows.
 */
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './auth/authSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    // expenses: expensesReducer,   ← add future slices here
    // budgets:  budgetsReducer,
    // goals:    goalsReducer,
  },
  devTools: import.meta.env.MODE !== 'production',
});

export default store;
