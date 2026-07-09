import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import store from './store';
import { fetchProfile } from './store/auth/authSlice';
import App from './App';
import './index.css';

/**
 * On startup:
 *  1. fetchProfile() → populates Redux auth.user if a valid cookie exists.
 *  2. AppRoutes then decides whether to fetchSetup() based on auth state.
 *     (setup is fetched inside the SetupGate component, not here, so we
 *      don't hit /api/setup when the user is unauthenticated.)
 */
store.dispatch(fetchProfile());

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
