import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';

export default function PostCard({ post }) {
  const me = useSelector((s) => s.auth.user);
  const [likes, setLikes] = useState(post.likes?.length || 0);
  const [liked, setLiked] = useState(post.likes?.some((id) => id === me?._id));
  const [bookmarked, setBookmarked] = useState(me?.bookmarks?.includes(post._id));

  const like = async () => {
    setLiked(!liked); setLikes((c) => liked ? c - 1 : c + 1);
    try { await api.post(`/posts/${post._id}/like`); }
    catch { setLiked(liked); setLikes((c) => liked ? c + 1 : c - 1); }
  };
  const bookmark = async () => {
    setBookmarked(!bookmarked);
    await api.post(`/posts/${post._id}/bookmark`);
    toast.success(bookmarked ? 'Removed' : 'Saved');
  };
  const renderContent = (t) => t.split(/(\s+)/).map((w, i) =>
    w.startsWith('#') ? <Link key={i} to={`/search?q=${encodeURIComponent(w)}`} className="text-brand-600 hover:underline">{w}</Link>
    : w.startsWith('@') ? <Link key={i} to={`/u/${w.slice(1)}`} className="text-brand-600 hover:underline">{w}</Link>
    : <span key={i}>{w}</span>);

  return (
    <motion.article initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
      className="card p-4 mb-4">
      <header className="flex items-center gap-3 mb-3">
        <Link to={`/u/${post.user.username}`}>
          <img src={post.user.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${post.user.name}`} className="w-10 h-10 rounded-full" />
        </Link>
        <div>
          <Link to={`/u/${post.user.username}`} className="font-semibold hover:underline">
            {post.user.name} {post.user.verified && <span className="text-brand-500">✓</span>}
          </Link>
          <p className="text-xs text-slate-500">@{post.user.username} · {new Date(post.createdAt).toLocaleString()}</p>
        </div>
      </header>
      <div className="whitespace-pre-wrap text-[15px] leading-relaxed">{renderContent(post.content)}</div>
      {post.images?.length > 0 && (
        <div className={`mt-3 grid gap-2 ${post.images.length > 1 ? 'grid-cols-2' : ''}`}>
          {post.images.map((src) => <img key={src} src={src} className="rounded-xl w-full object-cover max-h-96" />)}
        </div>
      )}
      <footer className="flex items-center gap-6 mt-4 text-sm text-slate-500">
        <button onClick={like} className={`flex items-center gap-1 hover:text-red-500 ${liked ? 'text-red-500' : ''}`}>
          {liked ? '❤️' : '🤍'} {likes}
        </button>
        <Link to={`/post/${post._id}`} className="flex items-center gap-1 hover:text-brand-600">💬 {post.commentCount || 0}</Link>
        <button onClick={bookmark} className={`ml-auto hover:text-brand-600 ${bookmarked ? 'text-brand-600' : ''}`}>{bookmarked ? '🔖' : '📑'}</button>
      </footer>
    </motion.article>
  );
}
