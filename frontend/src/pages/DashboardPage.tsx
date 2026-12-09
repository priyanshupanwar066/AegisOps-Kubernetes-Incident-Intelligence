
import { Link } from 'react-router-dom';
import { useAppSelector } from '../hooks/storeHooks';
import useDocumentTitle from '../hooks/useDocumentTitle';

const DashboardPage = () => {
  const user = useAppSelector((state) => state.auth.user);
  useDocumentTitle('Dashboard');

  if (!user) {
    return <div className="rounded-[2rem] border border-slate-200 bg-white p-8 text-center text-slate-600 shadow-sm">Please log in to view your dashboard.</div>;
  }

  const summaryCards = [
    { title: 'Profile', value: `${user.firstName} ${user.lastName}`, hint: 'Personal details' },
    { title: 'Role', value: user.role === 'admin' ? 'Administrator' : 'Customer', hint: 'Access level' },
    { title: 'Email', value: user.email, hint: 'Primary contact' },
  ];

  const quickLinks = [
    { title: 'Orders', text: 'Track latest deliveries', to: '/orders' },
    { title: 'Shop', text: 'Browse fresh essentials', to: '/shop' },
    { title: 'Help', text: 'Get support in minutes', to: '/help' },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-emerald-50 via-white to-slate-50 p-8 shadow-sm">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">My account</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Welcome back, {user.firstName}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">Manage your profile, rewards, orders and saved preferences from one premium dashboard.</p>
          </div>
          <div className="rounded-[1.5rem] border border-emerald-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
            <div className="font-semibold text-slate-900">Membership status</div>
            <div className="mt-1">Prime member • Free delivery on orders above $30</div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {summaryCards.map((item) => (
          <div key={item.title} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-600">{item.title}</p>
            <p className="mt-3 text-lg font-semibold text-slate-900">{item.value}</p>
            <p className="mt-2 text-sm text-slate-500">{item.hint}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Quick actions</h2>
              <p className="mt-2 text-sm text-slate-600">Jump into the places that matter most.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {quickLinks.map((item) => (
              <Link key={item.title} to={item.to} className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-4 transition hover:border-emerald-300 hover:bg-emerald-50">
                <div className="text-sm font-semibold text-slate-900">{item.title}</div>
                <p className="mt-2 text-sm text-slate-600">{item.text}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-slate-200 bg-slate-900 p-6 text-white shadow-sm">
          <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">Account health</p>
          <h2 className="mt-3 text-2xl font-semibold">Your account is set up and ready to shop</h2>
          <div className="mt-6 space-y-3 text-sm text-slate-300">
            <div className="rounded-2xl bg-white/10 p-3">Verified email • Safe checkout • Fast deliveries</div>
            <div className="rounded-2xl bg-white/10 p-3">Personalised recommendations available from your activity</div>
            <div className="rounded-2xl bg-white/10 p-3">Support available for replacements and order issues</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
