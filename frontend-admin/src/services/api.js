import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

// Attach the staff JWT session token to every request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('lns_admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// The backend wraps every response as { success, data } (see
// backend/src/utils/response.js). Unwrap it here so call sites can read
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
      localStorage.removeItem('lns_admin_token');
      localStorage.removeItem('lns_admin_profile');
      // Avoid a redirect loop if the failing request IS the login attempt.
      if (!err.config?.url?.includes('/admin/login') && window.location.pathname !== '/login') {
        window.location.href = '/login?expired=1';
      }
    }
    const message = err.response?.data?.error?.message || err.message;
    return Promise.reject(Object.assign(err, { message }));
  }
);

export const adminAuthApi = {
  login: (email, password) => api.post('/admin/login', { email, password }),
};

export const dashboardApi = {
  getSummary: () => api.get('/admin/dashboard'),
};

export const adminGameApi = {
  // Section 9.4 lists the mutating endpoints only; listing is a companion
  // read endpoint the admin panel needs to render Section 6.4's game module.
  list: (params) => api.get('/admin/games', { params }),
  create: (payload) => api.post('/admin/games', payload),
  update: (id, payload) => api.put(`/admin/games/${id}`, payload),
  cancel: (id) => api.post(`/admin/games/${id}/cancel`),
};

export const adminUserApi = {
  list: (params) => api.get('/admin/users', { params }),
  updateStatus: (id, status) => api.put(`/admin/users/${id}/status`, { status }),
  updateVerification: (id, verificationStatus) => api.put(`/admin/users/${id}/verification`, { verificationStatus }),
};

export const adminAnnouncementApi = {
  list: () => api.get('/admin/announcements'),
  create: (payload) => api.post('/admin/announcements', payload),
  update: (id, payload) => api.put(`/admin/announcements/${id}`, payload),
  remove: (id) => api.delete(`/admin/announcements/${id}`),
};

export const adminReportApi = {
  transactions: (params) => api.get('/admin/reports/transactions', { params }),
};

export default api;
