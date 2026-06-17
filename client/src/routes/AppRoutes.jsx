/**
 * AppRoutes.jsx
 *
 * Route protection is driven entirely by Redux auth state, not localStorage.
 *
 * Flow on app load:
 *   1. main.jsx dispatches fetchProfile() before rendering.
 *   2. While in-flight, `initialized` is false → show full-page Loader.
 *   3. Once settled:
 *      - user != null  → authenticated
 *      - user == null  → unauthenticated
 *
 * ProtectedRoute: authenticated users only → else redirect /login
 * PublicRoute:    unauthenticated users only → else redirect /dashboard
 */
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  selectIsAuth,
  selectInitialized,
} from '../store/auth/authSlice';
import Loader from '../components/common/Loader';

import Login     from '../pages/Auth/Login';
import Register  from '../pages/Auth/Register';
import Dashboard from '../pages/Dashboard/Dashboard';

// ── Guards ────────────────────────────────────────────────────────────────────

const ProtectedRoute = ({ children }) => {
  const initialized = useSelector(selectInitialized);
  const isAuth      = useSelector(selectIsAuth);

  if (!initialized) return <Loader fullPage />;
  if (!isAuth)      return <Navigate to="/login" replace />;
  return children;
};

const PublicRoute = ({ children }) => {
  const initialized = useSelector(selectInitialized);
  const isAuth      = useSelector(selectIsAuth);

  if (!initialized) return <Loader fullPage />;
  if (isAuth)       return <Navigate to="/dashboard" replace />;
  return children;
};

// ── Routes ────────────────────────────────────────────────────────────────────

const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      {/* Public */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />

      {/* Protected */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Fallbacks */}
      <Route path="/"  element={<Navigate to="/dashboard" replace />} />
      <Route path="*"  element={<Navigate to="/dashboard" replace />} />
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;
