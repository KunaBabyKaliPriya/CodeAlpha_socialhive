import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import { connectSocket } from '../../services/socket';

const tokenLS = localStorage.getItem('token');

export const login = createAsyncThunk('auth/login', async (body) => {
  const { data } = await api.post('/auth/login', body);
  localStorage.setItem('token', data.accessToken);
  connectSocket(data.accessToken);
  return data;
});
export const register = createAsyncThunk('auth/register', async (body) => {
  const { data } = await api.post('/auth/register', body);
  localStorage.setItem('token', data.accessToken);
  connectSocket(data.accessToken);
  return data;
});
export const loadMe = createAsyncThunk('auth/me', async () => {
  const { data } = await api.get('/users/me');
  return data;
});

const slice = createSlice({
  name: 'auth',
  initialState: { user: null, token: tokenLS || null, status: 'idle' },
  reducers: {
    setToken: (s, a) => { s.token = a.payload; localStorage.setItem('token', a.payload); },
    logout: (s) => { s.user = null; s.token = null; localStorage.removeItem('token'); },
  },
  extraReducers: (b) => {
    b.addCase(login.fulfilled, (s, a) => { s.user = a.payload.user; s.token = a.payload.accessToken; });
    b.addCase(register.fulfilled, (s, a) => { s.user = a.payload.user; s.token = a.payload.accessToken; });
    b.addCase(loadMe.fulfilled, (s, a) => { s.user = a.payload; if (s.token) connectSocket(s.token); });
  },
});
export const { setToken, logout } = slice.actions;
export default slice.reducer;
