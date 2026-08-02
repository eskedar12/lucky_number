import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authApi, authDevApi } from '../../services/api';

export const loginWithTelegram = createAsyncThunk(
  'auth/loginWithTelegram',
  async (initData) => {
    const { data } = await authApi.loginWithTelegram(initData);
    localStorage.setItem('lns_token', data.token);
    return data.user;
  }
);

// Dev-only bypass for testing outside the real Telegram client — see
// /api/auth/dev-login on the backend, which refuses to run in production.
export const devLogin = createAsyncThunk('auth/devLogin', async () => {
  const { data } = await authDevApi.devLogin();
  localStorage.setItem('lns_token', data.token);
  return data.user;
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    status: 'idle', // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {
    logout(state) {
      localStorage.removeItem('lns_token');
      state.user = null;
      state.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginWithTelegram.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(loginWithTelegram.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
      })
      .addCase(loginWithTelegram.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(devLogin.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(devLogin.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
      })
      .addCase(devLogin.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
