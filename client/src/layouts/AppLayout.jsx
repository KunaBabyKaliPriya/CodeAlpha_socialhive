import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import RightRail from '../components/RightRail';
import TopBar from '../components/TopBar';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getSocket } from '../services/socket';
import { pushNotif } from '../redux/slices/notifSlice';
import toast from 'react-hot-toast';

export default function AppLayout() {
  const dispatch = useDispatch();
  useEffect(() => {
    const s = getSocket();
    if (!s) return;
    const handler = (n) => {
      dispatch(pushNotif(n));
      toast(`🔔 New ${n.type}`);
    };
    s.on('notification:new', handler);
    return () => s.off('notification:new', handler);
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <TopBar />
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 px-4 pt-6">
        <aside className="hidden md:block col-span-3"><Sidebar /></aside>
        <main className="col-span-12 md:col-span-6"><Outlet /></main>
        <aside className="hidden lg:block col-span-3"><RightRail /></aside>
      </div>
    </div>
  );
}
