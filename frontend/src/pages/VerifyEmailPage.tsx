
import useDocumentTitle from '../hooks/useDocumentTitle';

const VerifyEmailPage = () => {
  useDocumentTitle('Verify email');
  return (
    <div className="space-y-6 rounded-[2rem] bg-slate-950/90 p-8 shadow-soft ring-1 ring-white/10 text-slate-100">
      <h2 className="text-3xl font-semibold">Email verification</h2>
      <p className="text-sm text-slate-400">A verification link has been sent to your inbox. Complete verification to unlock full account access.</p>
      <p className="rounded-3xl bg-slate-900 p-6 text-sm">This interface is part of the Cartix authentication experience. In production, verification will be delivered via email and account activation flows.</p>
    </div>
  );
};

export default VerifyEmailPage;
