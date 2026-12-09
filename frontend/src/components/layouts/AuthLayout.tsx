import { Outlet, Link } from 'react-router-dom';

const AuthLayout = () => (
  <div className="min-h-screen bg-[linear-gradient(145deg,_#ffffff_0%,_#F1F3F6_100%)] px-4 py-10 text-[#1F1F1F] sm:px-6">
    <div className="mx-auto grid max-w-6xl gap-6 rounded-[2rem] border border-black/5 bg-white/90 p-4 shadow-elevated backdrop-blur lg:grid-cols-[0.95fr_1.05fr] lg:p-6">
      <div className="rounded-[1.75rem] bg-[linear-gradient(135deg,_rgba(84,178,38,0.08)_0%,_#ffffff_100%)] p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#54B226] text-lg font-extrabold text-white">C</div>
          <div>
            <h1 className="text-2xl font-extrabold text-[#1F1F1F]">Cartix</h1>
            <p className="text-sm text-[#1F1F1F]/60">Trusted groceries, fast delivery, and simple checkout.</p>
          </div>
        </div>

        <div className="mt-8 space-y-4 rounded-[1.5rem] border border-[#54B226]/15 bg-white/80 p-6">
          <div className="text-xs font-bold uppercase tracking-[0.25em] text-[#54B226]">Why shoppers love Cartix</div>
          <div className="space-y-3 text-sm text-[#1F1F1F]/70">
            <div className="rounded-2xl bg-[#54B226]/8 p-3">Secure sessions and smooth checkout for everyday essentials.</div>
            <div className="rounded-2xl bg-[#54B226]/8 p-3">Fresh products, trusted brands, and flexible delivery windows.</div>
            <div className="rounded-2xl bg-[#54B226]/8 p-3">Your cart, orders, and account stay organized in one place.</div>
          </div>
        </div>
      </div>

      <div className="rounded-[1.75rem] border border-black/5 bg-white p-6 sm:p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#54B226]">Welcome back</p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#1F1F1F]">Continue your premium shopping experience</h2>
          </div>
          <Link to="/" className="text-sm font-bold text-[#3d8318] hover:text-[#2e6512]">Back home</Link>
        </div>
        <Outlet />
      </div>
    </div>
  </div>
);

export default AuthLayout;