
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch } from '../hooks/storeHooks';
import { register as registerUser } from '../services/authService';
import { setCredentials } from '../store/slices/authSlice';
import useDocumentTitle from '../hooks/useDocumentTitle';

const RegisterPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useDocumentTitle('Register');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      const response = await registerUser({ firstName, lastName, email, password });
      dispatch(setCredentials({ user: response.data.user, accessToken: response.data.accessToken, refreshToken: response.data.refreshToken }));
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to register. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-semibold text-slate-900">Create your account</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">Start shopping premium products with Cartix and keep all your orders, rewards and favourites organised.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
        {error && <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700">First name</label>
            <input value={firstName} onChange={(event) => setFirstName(event.target.value)} required className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500" placeholder="Asha" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Last name</label>
            <input value={lastName} onChange={(event) => setLastName(event.target.value)} required className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500" placeholder="Patel" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Email</label>
          <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" required className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500" placeholder="you@example.com" />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Password</label>
          <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" required className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500" placeholder="Create a secure password" />
        </div>

        <button type="submit" disabled={isSubmitting} className="w-full rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70">{isSubmitting ? 'Creating account...' : 'Create account'}</button>

        <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
          Demo mode is enabled. You can sign up and continue even if the backend service is temporarily unavailable.
        </div>

        <p className="text-center text-sm text-slate-600">Already have an account? <Link to="/login" className="font-semibold text-emerald-700 hover:text-emerald-800">Sign in</Link></p>
      </form>
    </div>
  );
};

export default RegisterPage;
