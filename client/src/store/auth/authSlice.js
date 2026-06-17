/**
 * authSlice.js
 *
 * Manages authentication state globally.
 *
 * State shape:
 *   user        — null | { id, firstName, lastName, email, createdAt }
 *   status      — 'idle' | 'loading' | 'succeeded' | 'failed'
 *   error       — null | string
 *   initialized — bool  (true after the startup fetchProfile attempt resolves)
 *
 * HTTP-only cookie architecture:
 *   - The server sets the JWT in a secure HTTP-only cookie on login.
 *   - The browser sends it automatically on every request (withCredentials).
 *   - The frontend NEVER reads or writes a token. Auth state is derived
 *     solely from whether fetchProfile() succeeds or fails.
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  registerApi,
  loginApi,
  logoutApi,
  fetchProfileApi,
} from '../../api/authApi';

// ─── Async Thunks ────────────────────────────────────────────────────────────

/**
 * registerUser
 * Calls POST /auth/register.
 * On success the user is NOT automatically logged in —
 * they are redirected to /login to sign in explicitly.
 */
export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (formData, { rejectWithValue }) => {
    try {
      const res = await registerApi(formData);
      return res.data; // { message: 'Account created successfully' }
    } catch (err) {
      // Unwrap server validation errors or generic messages
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Registration failed. Please try again.';
      return rejectWithValue(message);
    }
  }
);

/**
 * loginUser
 * Calls POST /auth/login.
 * Server sets HTTP-only cookie; we receive the user object in the response.
 */
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const res = await loginApi(credentials);
      return res.data.user; // { id, firstName, lastName, email, createdAt }
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Invalid credentials. Please try again.';
      return rejectWithValue(message);
    }
  }
);

/**
 * logoutUser
 * Calls POST /auth/logout — server clears the HTTP-only cookie.
 */
export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      await logoutApi();
    } catch (err) {
      // Even if the network call fails, clear local state
      return rejectWithValue(
        err.response?.data?.message || 'Logout failed.'
      );
    }
  }
);

/**
 * fetchProfile
 * Calls GET /auth/profile — uses the cookie to verify the session.
 * Dispatched on every app startup to rehydrate Redux state.
 * A 401 response simply means "not logged in" — not an error to surface.
 */
export const fetchProfile = createAsyncThunk(
  'auth/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetchProfileApi();
      return res.data.user; // { id, firstName, lastName, email, createdAt }
    } catch (err) {
      // 401 = unauthenticated (expected on first visit) — not a hard failure
      if (err.response?.status === 401) {
        return rejectWithValue(null); // signals "no session"
      }
      return rejectWithValue(
        err.response?.data?.message || 'Failed to fetch profile.'
      );
    }
  }
);

// ─── Slice ───────────────────────────────────────────────────────────────────

const initialState = {
  user:        null,
  status:      'idle',   // 'idle' | 'loading' | 'succeeded' | 'failed'
  error:       null,
  initialized: false,    // true after startup fetchProfile attempt settles
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Manually clear auth state (e.g., after a hard nav to /login)
    clearAuthState(state) {
      state.user   = null;
      state.status = 'idle';
      state.error  = null;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // ── registerUser ──
    builder
      .addCase(registerUser.pending, (state) => {
        state.status = 'loading';
        state.error  = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.status = 'succeeded';
        // user stays null — must log in explicitly
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error  = action.payload;
      });

    // ── loginUser ──
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading';
        state.error  = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user   = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error  = action.payload;
      });

    // ── logoutUser ──
    builder
      .addCase(logoutUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user   = null;
        state.status = 'idle';
        state.error  = null;
      })
      .addCase(logoutUser.rejected, (state) => {
        // Clear local state regardless — cookie may already be gone
        state.user   = null;
        state.status = 'idle';
      });

    // ── fetchProfile ──
    builder
      .addCase(fetchProfile.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.user        = action.payload;
        state.status      = 'succeeded';
        state.initialized = true;
      })
      .addCase(fetchProfile.rejected, (state) => {
        state.user        = null;   // no active session
        state.status      = 'idle';
        state.initialized = true;   // still mark as initialized
      });
  },
});

export const { clearAuthState, clearError } = authSlice.actions;

// ─── Selectors ───────────────────────────────────────────────────────────────
export const selectUser        = (state) => state.auth.user;
export const selectAuthStatus  = (state) => state.auth.status;
export const selectAuthError   = (state) => state.auth.error;
export const selectInitialized = (state) => state.auth.initialized;
export const selectIsAuth      = (state) => state.auth.user !== null;

export default authSlice.reducer;
