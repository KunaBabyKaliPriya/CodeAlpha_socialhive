import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchNotifs, clearUnread } from '../redux/slices/notifSlice';
import api from '../services/api';

export default function Notifications() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.notif.items);
  useEffect(() => {
    dispatch(fetchNotifs());
    api.post('/notifications/read-all').then(() => dispatch(clearUnread()));
  }, [dispatch]);
  return (
    <div className="card divide-y divide-slate-200 dark:divide-slate-800">
      <h1 className="px-4 py-3 font-bold">Notifications</h1>
      {items.length === 0 && <p className="p-6 text-center text-slate-500">No notifications.</p>}
      {items.map((n) => (
        <div key={n._id} className="px-4 py-3 flex gap-3 items-center">
          <img src={n.sender?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${n.sender?.name||'?'}`} className="w-10 h-10 rounded-full" />
          <p className="text-sm flex-1">
            <b>{n.sender?.name || 'Someone'}</b> {n.type === 'follow' ? 'started following you' : n.type === 'like' ? 'liked your post' : n.type === 'comment' ? 'commented on your post' : n.type}
          </p>
          <span className="text-xs text-slate-500">{new Date(n.createdAt).toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}
