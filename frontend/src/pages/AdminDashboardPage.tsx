
import useDocumentTitle from '../hooks/useDocumentTitle';

const AdminDashboardPage = () => {
  useDocumentTitle('Admin');

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] bg-white p-8 shadow-soft dark:bg-slate-900">
        <h1 className="text-3xl font-semibold">Admin dashboard</h1>
        <p className="mt-3 text-slate-500 dark:text-slate-400">Review sales, inventory, and customer activity with a modern enterprise dashboard.</p>
      </section>
      <div className="grid gap-6 md:grid-cols-3">
        {[
          { title: 'Sales', value: '$128k' },
          { title: 'Orders', value: '1,240' },
          { title: 'Customers', value: '5,300' },
        ].map((widget) => (
          <div key={widget.title} className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-soft">
            <p className="text-sm uppercase tracking-[0.2em] text-sky-300">{widget.title}</p>
            <p className="mt-4 text-3xl font-semibold">{widget.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboardPage;
