import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { login } from '../redux/slices/authSlice';

export default function Login() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();
  const dispatch = useDispatch(); const nav = useNavigate();
  const onSubmit = async (v) => {
    try { await dispatch(login(v)).unwrap(); toast.success('Welcome back!'); nav('/feed'); }
    catch (e) { toast.error(e.response?.data?.message || e.message); }
  };
  return (
    <div className="min-h-screen grid place-items-center px-4">
      <form onSubmit={handleSubmit(onSubmit)} className="card p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-1">Welcome back 👋</h1>
        <p className="text-sm text-slate-500 mb-6">Sign in to SocialHive</p>
        <label className="text-sm font-medium">Email</label>
        <input className="input mt-1 mb-3" type="email" {...register('email', { required: true })} />
        <label className="text-sm font-medium">Password</label>
        <input className="input mt-1 mb-4" type="password" {...register('password', { required: true })} />
        <button disabled={isSubmitting} className="btn-primary w-full">Sign in</button>
        <p className="text-sm text-center mt-4 text-slate-500">
          No account? <Link to="/register" className="text-brand-600 font-medium">Create one</Link>
        </p>
      </form>
    </div>
  );
}
