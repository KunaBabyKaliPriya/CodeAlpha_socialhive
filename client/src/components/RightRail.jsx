import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function RightRail() {
  const [tags, setTags] = useState([]);
  const [users, setUsers] = useState([]);
  useEffect(() => {
    api.get('/posts/trending-tags').then((r) => setTags(r.data)).catch(() => {});
    api.get('/users/suggested').then((r) => setUsers(r.data)).catch(() => {});
  }, []);
  const follow = async (id) => {
    await api.post(`/users/${id}/follow`);
    setUsers((u) => u.filter((x) => x._id !== id));
    toast.success('Followed');
  };
  return (
    <div className="space-y-4 sticky top-20">
      <div className="card p-4">
        <h3 className="font-semibold mb-3">🔥 Trending</h3>
        <ul className="space-y-2 text-sm">
          {tags.length === 0 && <li className="text-slate-500">No trends yet.</li>}
          {tags.map((t) => (
            <li key={t._id}><Link to={`/search?q=%23${t._id}`} className="text-brand-600 hover:underline">#{t._id}</Link> <span className="text-slate-500">· {t.count}</span></li>
          ))}
        </ul>
      </div>
      <div className="card p-4">
        <h3 className="font-semibold mb-3">✨ Who to follow</h3>
        <ul className="space-y-3">
          {users.map((u) => (
            <li key={u._id} className="flex items-center gap-3">
              <img src={u.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${u.name}`} className="w-10 h-10 rounded-full" />
              <div className="flex-1 min-w-0">
                <Link to={`/u/${u.username}`} className="font-medium text-sm hover:underline truncate block">{u.name}</Link>
                <p className="text-xs text-slate-500 truncate">@{u.username}</p>
              </div>
              <button onClick={() => follow(u._id)} className="btn-primary text-xs px-3 py-1">Follow</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
