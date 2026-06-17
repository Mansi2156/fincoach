import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import store from './store';
import { fetchProfile } from './store/auth/authSlice';
import App from './App';
import './index.css';

/**
 * Dispatch fetchProfile() immediately on startup.
 * This hits GET /auth/profile with the HTTP-only cookie.
 * If a valid session exists the Redux user state is populated;
 * if not, the store stays { user: null, initialized: true }.
 *
 * AppRoutes uses `initialized` to show a full-page loader while
 * this request is in-flight, so there is never a flash-of-wrong-route.
 */
store.dispatch(fetchProfile());

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
