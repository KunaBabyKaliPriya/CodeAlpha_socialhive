import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { useState } from 'react';

export default function TopBar() {
  const { user } = useSelector((s) => s.auth);
  const unread = useSelector((s) => s.notif.unread);
  const dispatch = useDispatch();
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const toggleDark = () => {
    const root = document.documentElement;
    const next = !root.classList.contains('dark');
    root.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };
  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-white/70 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 h-14">
        <Link to="/feed" className="font-bold text-lg bg-gradient-to-r from-brand-500 to-pink-500 bg-clip-text text-transparent">SocialHive</Link>
        <form onSubmit={(e) => { e.preventDefault(); nav(`/search?q=${encodeURIComponent(q)}`); }} className="flex-1 max-w-md">
          <input className="input" placeholder="Search users, posts, #tags" value={q} onChange={(e) => setQ(e.target.value)} />
        </form>
        <div className="flex items-center gap-2">
          <button onClick={toggleDark} className="btn-ghost">🌓</button>
          <Link to="/notifications" className="btn-ghost relative">
            🔔 {unread > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1.5">{unread}</span>}
          </Link>
          {user && (
            <Link to={`/u/${user.username}`} className="flex items-center gap-2">
              <img src={user.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`} className="w-8 h-8 rounded-full" />
            </Link>
          )}
          <button onClick={() => { dispatch(logout()); nav('/login'); }} className="btn-ghost text-sm">Logout</button>
        </div>
      </div>
    </header>
  );
}
