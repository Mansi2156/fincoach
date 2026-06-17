/**
 * MainLayout.jsx
 * Uses Redux for user display and logout.
 * No localStorage. Dispatches logoutUser thunk on sign-out.
 */
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser, selectUser } from '../store/auth/authSlice';

const NAV_ITEMS = [
  {
    to: '/dashboard', label: 'Dashboard',
    icon: (<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="1" y="1" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" /><rect x="10" y="1" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" /><rect x="1" y="10" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" /><rect x="10" y="10" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" /></svg>),
  },
  {
    to: '/expenses/add', label: 'Add Expense',
    icon: (<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.5" /><path d="M9 5v8M5 9h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>),
  },
  {
    to: '/expenses', label: 'Fixed Expenses',
    icon: (<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="1" y="3" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" /><path d="M1 7h16" stroke="currentColor" strokeWidth="1.5" /></svg>),
  },
  {
    to: '/budgets', label: 'Budgets',
    icon: (<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.5" /><path d="M9 4v1M9 13v1M4 9h1M13 9h1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><circle cx="9" cy="9" r="3" stroke="currentColor" strokeWidth="1.5" /></svg>),
  },
  {
    to: '/emergency-fund', label: 'Emergency Fund',
    icon: (<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2L2 6v5c0 3.3 3 5.8 7 6.9 4-1.1 7-3.6 7-6.9V6L9 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>),
  },
  {
    to: '/goals', label: 'Goals',
    icon: (<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.5" /><circle cx="9" cy="9" r="4" stroke="currentColor" strokeWidth="1.5" /><circle cx="9" cy="9" r="1.5" fill="currentColor" /></svg>),
  },
  {
    to: '/reports', label: 'Reports',
    icon: (<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 14l3-4 4 2 4-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>),
  },
];

/** Returns "RK" from "Rohan Kumar" */
const getInitials = (user) => {
  if (!user) return '??';
  return `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase();
};

const MainLayout = ({ children }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user     = useSelector(selectUser);
  const [month]  = useState('June 2026');

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate('/login', { replace: true });
  };

  const displayName = user ? `${user.firstName} ${user.lastName}` : '';
  const initials    = getInitials(user);

  return (
    <div className="main-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar__brand">
          <span className="sidebar__brand-text">FinCoach</span>
        </div>

        <nav className="sidebar__nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/dashboard'}
              className={({ isActive }) =>
                `sidebar__nav-item${isActive ? ' sidebar__nav-item--active' : ''}`
              }
            >
              <span className="sidebar__nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__footer">
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `sidebar__nav-item${isActive ? ' sidebar__nav-item--active' : ''}`
            }
          >
            <span className="sidebar__nav-icon">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M9 1.5v1M9 15.5v1M1.5 9h1M15.5 9h1M3.4 3.4l.7.7M13.9 13.9l.7.7M3.4 14.6l.7-.7M13.9 4.1l.7-.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </span>
            <span>Settings</span>
          </NavLink>
        </div>
      </aside>

      {/* Main content */}
      <div className="main-content">
        <header className="topbar">
          <div className="topbar__month">
            <span>{month}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="topbar__actions">
            <button className="topbar__notif" aria-label="Notifications">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 2a6 6 0 00-6 6v3l-1.5 2.5h15L16 11V8a6 6 0 00-6-6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M8 16a2 2 0 004 0" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span className="topbar__notif-dot" />
            </button>
            <button className="topbar__avatar" onClick={handleLogout} title="Sign out">
              {initials}
            </button>
            {displayName && <span className="topbar__username">{displayName}</span>}
          </div>
        </header>

        <div className="main-content__body">{children}</div>
      </div>
    </div>
  );
};

export default MainLayout;
