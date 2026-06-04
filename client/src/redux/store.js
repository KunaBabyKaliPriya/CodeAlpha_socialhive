import { configureStore } from '@reduxjs/toolkit';
import auth from './slices/authSlice';
import posts from './slices/postsSlice';
import notif from './slices/notifSlice';

export const store = configureStore({
  reducer: { auth, posts, notif },
});
