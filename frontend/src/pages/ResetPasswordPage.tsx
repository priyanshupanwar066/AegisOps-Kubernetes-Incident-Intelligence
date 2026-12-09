
import { FormEvent, useState } from 'react';
import { resetPassword } from '../services/authService';
import useDocumentTitle from '../hooks/useDocumentTitle';

const ResetPasswordPage = () => {
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useDocumentTitle('Reset password');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      await resetPassword(token, password);
      setMessage('Password has been reset successfully.');
      setError('');
    } catch {
      setError('Unable to reset password. Please check your token and try again.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-semibold">Set a new password</h2>
        <p className="mt-3 text-sm text-slate-400">Use the secure token from your email to create a new password.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5 rounded-[2rem] bg-slate-950/90 p-6 shadow-soft ring-1 ring-white/10">
        {message && <p className="rounded-3xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{message}</p>}
        {error && <p className="rounded-3xl bg-rose-500/10 px-4 py-3 text-sm text-rose-300">{error}</p>}
        <div>
          <label className="block text-sm font-medium text-slate-300">Reset token</label>
          <input value={token} onChange={(event) => setToken(event.target.value)} required className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300">New password</label>
          <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" required className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none focus:border-sky-500" />
        </div>
        <button type="submit" className="w-full rounded-3xl bg-sky-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">Reset password</button>
      </form>
    </div>
  );
};

export default ResetPasswordPage;
