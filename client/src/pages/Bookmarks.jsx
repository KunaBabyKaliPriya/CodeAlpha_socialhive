import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import api from '../services/api';
import PostCard from '../components/PostCard';
export default function Bookmarks() {
  const me = useSelector((s) => s.auth.user);
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    if (!me?.bookmarks?.length) return;
    Promise.all(me.bookmarks.map((id) => api.get(`/posts/${id}`).then((r) => r.data).catch(() => null)))
      .then((arr) => setPosts(arr.filter(Boolean)));
  }, [me]);
  if (!posts.length) return <div className="card p-8 text-center text-slate-500">No bookmarks yet 🔖</div>;
  return <div>{posts.map((p) => <PostCard key={p._id} post={p} />)}</div>;
}
