
import { FormEvent, useState } from 'react';
import { forgotPassword } from '../services/authService';
import useDocumentTitle from '../hooks/useDocumentTitle';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useDocumentTitle('Forgot password');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const response = await forgotPassword(email);
      setMessage('If your email is recognized, you will receive reset instructions.');
      setError('');
    } catch {
      setError('Unable to send reset instructions.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-semibold">Reset your password</h2>
        <p className="mt-3 text-sm text-slate-400">Enter your email address and we’ll send a reset link.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5 rounded-[2rem] bg-slate-950/90 p-6 shadow-soft ring-1 ring-white/10">
        {message && <p className="rounded-3xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{message}</p>}
        {error && <p className="rounded-3xl bg-rose-500/10 px-4 py-3 text-sm text-rose-300">{error}</p>}
        <div>
          <label className="block text-sm font-medium text-slate-300">Email address</label>
          <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" required className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-500" />
        </div>
        <button type="submit" className="w-full rounded-3xl bg-sky-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">Send reset link</button>
      </form>
    </div>
  );
};

export default ForgotPasswordPage;
