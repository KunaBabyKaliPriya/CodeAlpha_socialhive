import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { register as registerThunk } from '../redux/slices/authSlice';

export default function Register() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();
  const dispatch = useDispatch(); const nav = useNavigate();
  const onSubmit = async (v) => {
    try { await dispatch(registerThunk(v)).unwrap(); toast.success('Welcome!'); nav('/feed'); }
    catch (e) { toast.error(e.response?.data?.message || e.message); }
  };
  return (
    <div className="min-h-screen grid place-items-center px-4">
      <form onSubmit={handleSubmit(onSubmit)} className="card p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-1">Join SocialHive</h1>
        <p className="text-sm text-slate-500 mb-6">Create your account</p>
        <div className="grid gap-3">
          <input className="input" placeholder="Full name" {...register('name', { required: true })} />
          <input className="input" placeholder="Username (a-z, 0-9, _)" {...register('username', { required: true })} />
          <input className="input" placeholder="Email" type="email" {...register('email', { required: true })} />
          <input className="input" placeholder="Password (min 8)" type="password" {...register('password', { required: true, minLength: 8 })} />
        </div>
        <button disabled={isSubmitting} className="btn-primary w-full mt-5">Create account</button>
        <p className="text-sm text-center mt-4 text-slate-500">
          Have an account? <Link to="/login" className="text-brand-600 font-medium">Sign in</Link>
        </p>
      </form>
    </div>
  );
}
