/**
 * store/index.js
 * Redux Toolkit store configuration.
 */
import { configureStore } from '@reduxjs/toolkit';
import authReducer  from './auth/authSlice';
import setupReducer from './setup/setupSlice';

const store = configureStore({
  reducer: {
    auth:  authReducer,
    setup: setupReducer,
    // expenses: expensesReducer,
    // budgets:  budgetsReducer,
    // goals:    goalsReducer,
  },
  devTools: import.meta.env.MODE !== 'production',
});

export default store;
