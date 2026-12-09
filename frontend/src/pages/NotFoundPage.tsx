
import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';

const NotFoundPage = () => {
  useDocumentTitle('Page not found');
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="text-sm uppercase tracking-[0.4em] text-sky-500">404</p>
      <h1 className="mt-4 text-5xl font-semibold text-slate-900 dark:text-slate-100">Page not found</h1>
      <p className="mt-3 max-w-xl text-sm text-slate-500 dark:text-slate-400">The page you are looking for doesn’t exist or has been moved.</p>
      <Link to="/" className="mt-8 inline-flex rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">Back to home</Link>
    </div>
  );
};

export default NotFoundPage;
