import axios from 'axios';
import { store } from '../redux/store';
import { logout, setToken } from '../redux/slices/authSlice';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
});

api.interceptors.request.use((cfg) => {
  const t = store.getState().auth.token;
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

let refreshing = null;
api.interceptors.response.use(
  (r) => r,
  async (err) => {
    const original = err.config;
    if (err.response?.status === 401 && !original._retry) {
      original._retry = true;
      try {
        refreshing = refreshing || axios.post(
          (import.meta.env.VITE_API_URL || 'http://localhost:5000/api') + '/auth/refresh',
          {}, { withCredentials: true }
        );
        const { data } = await refreshing;
        refreshing = null;
        store.dispatch(setToken(data.accessToken));
        original.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(original);
      } catch {
        store.dispatch(logout());
      }
    }
    return Promise.reject(err);
  }
);

export default api;
