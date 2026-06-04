import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchFeed = createAsyncThunk('posts/feed', async (page = 1) => {
  const { data } = await api.get(`/posts/feed?page=${page}`);
  return { page, items: data };
});
export const createPost = createAsyncThunk('posts/create', async (body) => {
  const { data } = await api.post('/posts', body);
  return data;
});
export const toggleLike = createAsyncThunk('posts/like', async (id) => {
  const { data } = await api.post(`/posts/${id}/like`);
  return { id, ...data };
});

const slice = createSlice({
  name: 'posts',
  initialState: { feed: [], page: 1, hasMore: true, status: 'idle' },
  reducers: { resetFeed: (s) => { s.feed = []; s.page = 1; s.hasMore = true; } },
  extraReducers: (b) => {
    b.addCase(fetchFeed.fulfilled, (s, a) => {
      const { page, items } = a.payload;
      s.page = page;
      s.hasMore = items.length === 10;
      s.feed = page === 1 ? items : [...s.feed, ...items];
    });
    b.addCase(createPost.fulfilled, (s, a) => { s.feed.unshift(a.payload); });
    b.addCase(toggleLike.fulfilled, (s, a) => {
      const p = s.feed.find((x) => x._id === a.payload.id);
      if (p) {
        p.likes = a.payload.liked ? [...p.likes, 'me'] : p.likes.slice(0, -1);
      }
    });
  },
});
export const { resetFeed } = slice.actions;
export default slice.reducer;
