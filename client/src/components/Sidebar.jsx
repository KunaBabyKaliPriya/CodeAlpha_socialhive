import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
const items = [
  ['/feed', '🏠 Home'], ['/explore', '🌐 Explore'], ['/notifications', '🔔 Notifications'],
  ['/messages', '💬 Messages'], ['/bookmarks', '🔖 Bookmarks'], ['/settings', '⚙️ Settings'],
];
export default function Sidebar() {
  const { user } = useSelector((s) => s.auth);
  return (
    <nav className="card p-4 sticky top-20 space-y-1">
      {items.map(([to, label]) => (
        <NavLink key={to} to={to} className={({ isActive }) =>
          `block px-3 py-2 rounded-xl text-sm font-medium ${isActive ? 'bg-brand-50 text-brand-700 dark:bg-slate-800 dark:text-brand-100' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
          {label}
        </NavLink>
      ))}
      {user?.role === 'admin' && (
        <NavLink to="/admin" className="block px-3 py-2 rounded-xl text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800">🛡️ Admin</NavLink>
      )}
    </nav>
  );
}
