import { useForm } from 'react-hook-form';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import api from '../services/api';
import { loadMe } from '../redux/slices/authSlice';
import toast from 'react-hot-toast';

export default function EditProfile() {
  const me = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const { register, handleSubmit, reset } = useForm();
  useEffect(() => { if (me) reset({ name: me.name, bio: me.bio, location: me.location, website: me.website, skills: me.skills?.join(', ') || '' }); }, [me, reset]);

  const uploadAvatar = async (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    const fd = new FormData(); fd.append('image', f);
    const { data } = await api.post('/upload/image', fd);
    await api.patch('/users/me', { avatar: data.url });
    dispatch(loadMe()); toast.success('Avatar updated');
  };

  const onSubmit = async (v) => {
    const skills = v.skills?.split(',').map((s) => s.trim()).filter(Boolean) || [];
    await api.patch('/users/me', { ...v, skills });
    dispatch(loadMe()); toast.success('Profile saved');
  };
  if (!me) return null;
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card p-6 space-y-4">
      <h1 className="text-xl font-bold">Edit profile</h1>
      <div className="flex items-center gap-4">
        <img src={me.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${me.name}`} className="w-16 h-16 rounded-full" />
        <label className="btn-ghost cursor-pointer">Upload avatar<input type="file" hidden accept="image/*" onChange={uploadAvatar} /></label>
      </div>
      <div><label className="text-sm">Name</label><input className="input mt-1" {...register('name')} /></div>
      <div><label className="text-sm">Bio</label><textarea className="input mt-1" rows={3} {...register('bio')} /></div>
      <div><label className="text-sm">Location</label><input className="input mt-1" {...register('location')} /></div>
      <div><label className="text-sm">Website</label><input className="input mt-1" {...register('website')} /></div>
      <div><label className="text-sm">Skills (comma separated)</label><input className="input mt-1" {...register('skills')} /></div>
      <button className="btn-primary">Save</button>
    </form>
  );
}
