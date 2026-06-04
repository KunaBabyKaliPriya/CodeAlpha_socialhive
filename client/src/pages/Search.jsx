import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../services/api';
import PostCard from '../components/PostCard';

export default function Search() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const [input, setInput] = useState(q);
  const [data, setData] = useState({ users: [], posts: [], hashtags: [] });

  useEffect(() => {
    if (!q) return;
    const t = setTimeout(() => api.get(`/search?q=${encodeURIComponent(q)}`).then((r) => setData(r.data)), 250);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <div className="space-y-4">
      <form onSubmit={(e) => { e.preventDefault(); setParams({ q: input }); }} className="card p-3">
        <input className="input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Search..." />
      </form>
      {data.users.length > 0 && <div className="card p-4">
        <h3 className="font-semibold mb-3">People</h3>
        {data.users.map((u) => (
          <Link key={u._id} to={`/u/${u.username}`} className="flex items-center gap-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg px-2">
            <img src={u.avatar||`https://api.dicebear.com/7.x/initials/svg?seed=${u.name}`} className="w-10 h-10 rounded-full" />
            <div><p className="font-medium text-sm">{u.name}</p><p className="text-xs text-slate-500">@{u.username}</p></div>
          </Link>
        ))}
      </div>}
      {data.hashtags.length > 0 && <div className="card p-4">
        <h3 className="font-semibold mb-3">Hashtags</h3>
        {data.hashtags.map((h) => <p key={h._id} className="text-brand-600">#{h._id} <span className="text-xs text-slate-500">· {h.count}</span></p>)}
      </div>}
      {data.posts.map((p) => <PostCard key={p._id} post={p} />)}
    </div>
  );
}
