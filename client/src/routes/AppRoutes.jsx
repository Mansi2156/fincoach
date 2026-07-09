/**
 * AppRoutes.jsx
 *
 * Full routing + guard architecture:
 *
 *  App start:
 *    fetchProfile() dispatched in main.jsx
 *    While in-flight → `initialized` false → Loader shown everywhere
 *
 *  Once profile resolves:
 *    Not auth       → /login, /register only
 *    Authenticated  → SetupGate dispatches fetchSetup()
 *      setup null   → loading → Loader
 *      setup false  → /financial-setup
 *      setup true   → /dashboard (or requested route)
 */
import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { selectIsAuth, selectInitialized } from '../store/auth/authSlice';
import { fetchSetup, selectSetupExists, selectSetupStatus } from '../store/setup/setupSlice';

import Loader         from '../components/common/Loader';
import Login          from '../pages/Auth/Login';
import Register       from '../pages/Auth/Register';
import FinancialSetup from '../pages/FinancialSetup';
import Dashboard      from '../pages/Dashboard/Dashboard';

// Fetches setup once authenticated; shows loader until known
const SetupGate = ({ children }) => {
  const dispatch    = useDispatch();
  const setupExists = useSelector(selectSetupExists);
  const setupStatus = useSelector(selectSetupStatus);

  useEffect(() => {
    if (setupExists === null && setupStatus !== 'loading') {
      dispatch(fetchSetup());
    }
  }, [dispatch, setupExists, setupStatus]);

  if (setupExists === null || setupStatus === 'loading') return <Loader fullPage />;
  return children;
};

// Unauthenticated users only
const PublicRoute = ({ children }) => {
  const initialized = useSelector(selectInitialized);
  const isAuth      = useSelector(selectIsAuth);
  const setupExists = useSelector(selectSetupExists);

  if (!initialized) return <Loader fullPage />;
  if (isAuth) {
    if (setupExists === false) return <Navigate to="/financial-setup" replace />;
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

// Authenticated + setup complete only
const ProtectedRoute = ({ children }) => {
  const initialized = useSelector(selectInitialized);
  const isAuth      = useSelector(selectIsAuth);
  const setupExists = useSelector(selectSetupExists);

  if (!initialized) return <Loader fullPage />;
  if (!isAuth)      return <Navigate to="/login" replace />;

  return (
    <SetupGate>
      {setupExists === false
        ? <Navigate to="/financial-setup" replace />
        : children}
    </SetupGate>
  );
};

// Authenticated + setup NOT yet complete
const SetupRoute = ({ children }) => {
  const initialized = useSelector(selectInitialized);
  const isAuth      = useSelector(selectIsAuth);
  const setupExists = useSelector(selectSetupExists);

  if (!initialized) return <Loader fullPage />;
  if (!isAuth)      return <Navigate to="/login" replace />;

  return (
    <SetupGate>
      {setupExists === true
        ? <Navigate to="/dashboard" replace />
        : children}
    </SetupGate>
  );
};

const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/login"           element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register"        element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/financial-setup" element={<SetupRoute><FinancialSetup /></SetupRoute>} />
      <Route path="/dashboard"       element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/"                element={<Navigate to="/dashboard" replace />} />
      <Route path="*"                element={<Navigate to="/dashboard" replace />} />
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;
