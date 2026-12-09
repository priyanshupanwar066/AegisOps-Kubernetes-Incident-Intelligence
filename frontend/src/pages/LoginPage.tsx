
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch } from '../hooks/storeHooks';
import { login } from '../services/authService';
import { setCredentials } from '../store/slices/authSlice';
import useDocumentTitle from '../hooks/useDocumentTitle';

const LoginPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useDocumentTitle('Login');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      const response = await login({ email, password });
      dispatch(setCredentials({ user: response.data.user, accessToken: response.data.accessToken, refreshToken: response.data.refreshToken }));
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid email or password');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-semibold text-slate-900">Welcome back</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">Sign in to view your orders, save favourites and continue shopping with the same premium experience.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
        {error && <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

        <div>
          <label className="block text-sm font-medium text-slate-700">Email</label>
          <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" required className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500" placeholder="you@example.com" />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Password</label>
          <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" required className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500" placeholder="Enter your password" />
        </div>

        <button type="submit" disabled={isSubmitting} className="w-full rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70">{isSubmitting ? 'Signing in...' : 'Sign in'}</button>

        <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
          Demo tip: the app accepts any email/password combination when the backend is offline, so you can test the experience right away.
        </div>

        <div className="flex flex-col gap-2 text-center text-sm text-slate-600">
          <p>New to Cartix? <Link to="/register" className="font-semibold text-emerald-700 hover:text-emerald-800">Create account</Link></p>
          <p><Link to="/forgot-password" className="font-semibold text-emerald-700 hover:text-emerald-800">Forgot password?</Link></p>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
