import { useEffect, useState } from 'react';
import api from '../services/api';
import { useSelector } from 'react-redux';

export default function Admin() {
  const me = useSelector((s) => s.auth.user);
  const [stats, setStats] = useState(null);
  useEffect(() => { api.get('/admin/stats').then((r) => setStats(r.data)).catch(() => {}); }, []);
  if (me?.role !== 'admin') return <div className="card p-8 text-center">Admin only.</div>;
  if (!stats) return <div className="card p-8">Loading...</div>;
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">🛡️ Admin Dashboard</h1>
      <div className="grid grid-cols-3 gap-4">
        {[['Users', stats.users], ['Posts', stats.posts], ['Comments', stats.comments]].map(([l, v]) => (
          <div key={l} className="card p-4 text-center">
            <p className="text-3xl font-bold text-brand-600">{v}</p>
            <p className="text-sm text-slate-500">{l}</p>
          </div>
        ))}
      </div>
      <div className="card p-4">
        <h3 className="font-semibold mb-3">Recent users</h3>
        {stats.recentUsers.map((u) => (
          <div key={u._id} className="flex items-center gap-3 py-2">
            <img src={u.avatar||`https://api.dicebear.com/7.x/initials/svg?seed=${u.name}`} className="w-9 h-9 rounded-full" />
            <div className="text-sm"><p className="font-medium">{u.name}</p><p className="text-xs text-slate-500">@{u.username}</p></div>
            <span className="ml-auto text-xs text-slate-500">{new Date(u.createdAt).toLocaleDateString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
