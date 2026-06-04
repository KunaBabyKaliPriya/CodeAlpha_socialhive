import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
export const fetchNotifs = createAsyncThunk('notif/list', async () => {
  const { data } = await api.get('/notifications');
  return data;
});
const slice = createSlice({
  name: 'notif',
  initialState: { items: [], unread: 0 },
  reducers: {
    pushNotif: (s, a) => { s.items.unshift({ _id: Math.random().toString(), ...a.payload, isRead: false }); s.unread += 1; },
    clearUnread: (s) => { s.unread = 0; },
  },
  extraReducers: (b) => {
    b.addCase(fetchNotifs.fulfilled, (s, a) => {
      s.items = a.payload; s.unread = a.payload.filter((n) => !n.isRead).length;
    });
  },
});
export const { pushNotif, clearUnread } = slice.actions;
export default slice.reducer;
