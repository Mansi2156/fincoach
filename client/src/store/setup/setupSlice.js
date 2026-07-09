/**
 * setupSlice.js
 *
 * Manages financial setup state globally.
 *
 * State shape:
 *   exists      — null (unknown) | false (no setup) | true (setup complete)
 *   setup       — null | { monthlyIncome, fixedExpenses, savingsGoal,
 *                           totalFixed, availableToSpend, currency }
 *   status      — 'idle' | 'loading' | 'succeeded' | 'failed'
 *   error       — null | string
 *
 * `exists: null` means we haven't fetched yet (e.g. unauthenticated).
 * `exists: false` means authenticated but setup not completed → /financial-setup.
 * `exists: true`  means setup complete → /dashboard.
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchSetupApi, createSetupApi, updateSetupApi } from '../../api/setupApi';

// ─── Thunks ──────────────────────────────────────────────────────────────────

export const fetchSetup = createAsyncThunk(
  'setup/fetchSetup',
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetchSetupApi();
      return res.data; // { exists, setup }
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 'Failed to fetch financial setup.'
      );
    }
  }
);

export const createSetup = createAsyncThunk(
  'setup/createSetup',
  async (data, { rejectWithValue }) => {
    try {
      const res = await createSetupApi(data);
      return res.data.setup;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 'Failed to save financial setup.'
      );
    }
  }
);

export const updateSetup = createAsyncThunk(
  'setup/updateSetup',
  async (data, { rejectWithValue }) => {
    try {
      const res = await updateSetupApi(data);
      return res.data.setup;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 'Failed to update financial setup.'
      );
    }
  }
);

// ─── Slice ───────────────────────────────────────────────────────────────────

const initialState = {
  exists: null,   // null = unknown, false = no setup, true = complete
  setup:  null,
  status: 'idle',
  error:  null,
};

const setupSlice = createSlice({
  name: 'setup',
  initialState,
  reducers: {
    clearSetupError(state) {
      state.error = null;
    },
    resetSetup(state) {
      state.exists = null;
      state.setup  = null;
      state.status = 'idle';
      state.error  = null;
    },
  },
  extraReducers: (builder) => {
    // fetchSetup
    builder
      .addCase(fetchSetup.pending, (state) => {
        state.status = 'loading';
        state.error  = null;
      })
      .addCase(fetchSetup.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.exists = action.payload.exists;
        state.setup  = action.payload.setup;
      })
      .addCase(fetchSetup.rejected, (state, action) => {
        state.status = 'failed';
        state.error  = action.payload;
      });

    // createSetup
    builder
      .addCase(createSetup.pending, (state) => {
        state.status = 'loading';
        state.error  = null;
      })
      .addCase(createSetup.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.exists = true;
        state.setup  = action.payload;
      })
      .addCase(createSetup.rejected, (state, action) => {
        state.status = 'failed';
        state.error  = action.payload;
      });

    // updateSetup
    builder
      .addCase(updateSetup.pending, (state) => {
        state.status = 'loading';
        state.error  = null;
      })
      .addCase(updateSetup.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.exists = true;
        state.setup  = action.payload;
      })
      .addCase(updateSetup.rejected, (state, action) => {
        state.status = 'failed';
        state.error  = action.payload;
      });
  },
});

export const { clearSetupError, resetSetup } = setupSlice.actions;

// ─── Selectors ───────────────────────────────────────────────────────────────
export const selectSetup        = (state) => state.setup.setup;
export const selectSetupExists  = (state) => state.setup.exists;
export const selectSetupStatus  = (state) => state.setup.status;
export const selectSetupError   = (state) => state.setup.error;
export const selectSetupLoading = (state) => state.setup.status === 'loading';

export default setupSlice.reducer;
