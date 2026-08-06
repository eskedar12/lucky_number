import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { adminAuthApi } from '../../services/api';

function loadStoredAdmin() {
  try {
    const raw = localStorage.getItem('lns_admin_profile');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const { data } = await adminAuthApi.login(email, password);
      localStorage.setItem('lns_admin_token', data.token);
      localStorage.setItem('lns_admin_profile', JSON.stringify(data.admin));
      return data.admin;
    } catch (err) {
      return rejectWithValue(err.message || 'Login failed');
    }
  }
);

const storedAdmin = loadStoredAdmin();
const storedToken = typeof window !== 'undefined' ? localStorage.getItem('lns_admin_token') : null;

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    admin: storedAdmin,
    isAuthenticated: Boolean(storedToken && storedAdmin),
    status: 'idle', // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {
    logout(state) {
      localStorage.removeItem('lns_admin_token');
      localStorage.removeItem('lns_admin_profile');
      state.admin = null;
      state.isAuthenticated = false;
      state.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.admin = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Login failed';
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
