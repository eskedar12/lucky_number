import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

// Attach the JWT session token (issued after Telegram auth) to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('lns_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// The backend wraps every response as { success, data } (see utils/response.js
// on the server). Unwrap it here so every call site below can just read
// `data` directly instead of `data.data` everywhere.
api.interceptors.response.use(
  (res) => {
    if (res.data && typeof res.data === 'object' && 'success' in res.data) {
      res.data = res.data.data;
    }
    return res;
  },
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('lns_token');
    }
    // Surface the server's error message consistently for callers/UI.
    const message = err.response?.data?.error?.message || err.message;
    return Promise.reject(Object.assign(err, { message }));
  }
);

export const authDevApi = {
  // Dev-only bypass for testing outside the actual Telegram client — see
  // /api/auth/dev-login on the backend, disabled automatically in production.
  devLogin: () => api.post('/auth/dev-login'),
};

export const authApi = {
  loginWithTelegram: (initData) => api.post('/auth/telegram', { initData }),
  refresh: () => api.post('/auth/refresh'),
};

export const gameApi = {
  listGames: () => api.get('/games'),
  getGame: (id) => api.get(`/games/${id}`),
  selectCard: (id, number) => api.post(`/games/${id}/select`, { number }),
  getResult: (id) => api.get(`/games/${id}/result`),
  // Dev-only — see /api/games/dev/quick-create on the backend
  devQuickCreate: () => api.post('/games/dev/quick-create'),
};

export const walletApi = {
  getBalance: () => api.get('/wallet'),
  getTransactions: (page = 1) => api.get('/wallet/transactions', { params: { page } }),
  deposit: (amount) => api.post('/wallet/deposit', { amount }),
  withdraw: (amount) => api.post('/wallet/withdraw', { amount }),
};

export const userApi = {
  getProfile: () => api.get('/users/me'),
  updateProfile: (payload) => api.patch('/users/me', payload),
  getHistory: (page = 1) => api.get('/users/me/history', { params: { page } }),
  listAnnouncements: () => api.get('/announcements'),
};

export const notificationApi = {
  list: (page = 1) => api.get('/users/me/notifications', { params: { page } }),
  markRead: (id) => api.put(`/users/me/notifications/${id}/read`),
};

export default api;
