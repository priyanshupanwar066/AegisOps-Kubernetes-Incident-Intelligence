import { Link, Outlet } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks/storeHooks';
import { toggleTheme } from '../../store/slices/uiSlice';
import { logout } from '../../store/slices/authSlice';
import { FaMoon, FaSun, FaShoppingCart, FaTruck, FaShieldAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { useState } from 'react';
import CartDrawer from '../common/CartDrawer';

/**
 * Restyled to the "Cartix quick-commerce" system — see HomePage.tsx design
 * notes for the palette (yellow #F8CB45 / green #54B226 / ink #1F1F1F /
 * gray-bg #F1F3F6). All state, handlers, and data flow are unchanged —
 * only markup/classes. This is the root layout every page renders inside,
 * so getting its colors on-palette is what makes every page feel consistent.
 */

const MainLayout = () => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.ui.mode);
  const user = useAppSelector((state) => state.auth.user);
  const cartCount = useAppSelector((s) => s.cart.items.length);
  const [cartOpen, setCartOpen] = useState(false);

  const navLinks = [
    { to: '/shop', label: 'Shop' },
    { to: '/shop?category=grocery', label: 'Grocery' },
    { to: '/shop?category=fruits-vegetables', label: 'Fruits' },
    { to: '/deals', label: 'Deals' },
    { to: '/brands', label: 'Brands' },
    { to: '/help', label: 'Help' },
    { to: '/about', label: 'About' },
    { to: '/orders', label: 'Orders' },
    { to: '/dashboard', label: 'Account' },
  ];

  return (
    <div className="min-h-screen bg-[#F1F3F6] text-[#1F1F1F]">
      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-3 lg:px-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center gap-3 text-xl font-extrabold tracking-tight text-[#1F1F1F]">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#54B226] text-white shadow-sm">C</div>
                Cartix
              </Link>
              <div className="hidden items-center gap-2 rounded-full border border-black/10 bg-[#F1F3F6] px-3 py-1.5 text-sm text-[#1F1F1F]/70 sm:flex">
                <FaMapMarkerAlt className="text-[#54B226]" />
                <span>Deliver to</span>
                <select className="rounded-full border border-transparent bg-transparent text-sm font-semibold text-[#1F1F1F] outline-none">
                  <option>Current location</option>
                  <option>Home</option>
                  <option>Work</option>
                </select>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-3 lg:flex-row lg:items-center lg:justify-end">
              <div className="w-full max-w-2xl lg:mx-6">
                <div className="relative">
                  <input
                    placeholder="Search products, brands and categories"
                    className="w-full rounded-full border border-black/10 bg-[#F1F3F6] px-4 py-2.5 pr-24 text-sm outline-none focus:border-[#54B226]"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-[#54B226] px-3 py-1.5 text-sm font-bold text-white transition hover:bg-[#489a20]">Search</button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button onClick={() => dispatch(toggleTheme())} className="rounded-full border border-black/10 bg-white p-2.5 shadow-sm transition hover:border-[#54B226]/40">
                  {theme === 'dark' ? <FaMoon className="text-[#1F1F1F]/60" /> : <FaSun className="text-[#946800]" />}
                </button>

                <Link to="/cart" className="relative rounded-full border border-black/10 bg-white p-2.5 shadow-sm transition hover:border-[#54B226]/40">
                  <FaShoppingCart className="text-[#1F1F1F]" />
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#F8CB45] text-[10px] font-bold text-[#1F1F1F]">{cartCount}</span>
                </Link>

                {user ? (
                  <button onClick={() => dispatch(logout())} className="hidden rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-bold text-[#1F1F1F] transition hover:border-black/20 md:inline-flex">
                    Sign Out
                  </button>
                ) : (
                  <Link to="/login" className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-bold text-[#1F1F1F] transition hover:border-black/20">
                    Sign In
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-black/5 pt-3">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="rounded-full border border-black/10 bg-[#F1F3F6] px-3 py-2 text-sm font-semibold text-[#1F1F1F]/70 transition hover:border-[#54B226]/30 hover:bg-[#54B226]/10 hover:text-[#3d8318]">
                {link.label}
              </Link>
            ))}
            {user?.role === 'admin' && <Link to="/admin" className="rounded-full border border-black/10 bg-[#F1F3F6] px-3 py-2 text-sm font-semibold text-[#1F1F1F]/70 transition hover:border-[#54B226]/30 hover:bg-[#54B226]/10 hover:text-[#3d8318]">Admin</Link>}
          </div>
        </div>
      </header>

      <div className="bg-[#54B226]/10 text-[#3d8318]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2 text-sm">
          <div className="flex items-center gap-3">
            <FaTruck />
            <span className="font-semibold">Express delivery in select areas — as fast as 30 mins</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <FaShieldAlt />
              <span>Secure payments</span>
            </div>
            <div className="hidden items-center gap-2 sm:flex">Trusted by businesses — 99.9% uptime</div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-black/5 bg-white py-8 text-[#1F1F1F]/70">
        <div className="mx-auto max-w-7xl space-y-4 px-6 text-sm md:flex md:items-center md:justify-between">
          <p>© 2026 Cartix. Built for premium commerce experiences.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/" className="transition hover:text-[#3d8318]">Home</Link>
            <Link to="/shop" className="transition hover:text-[#3d8318]">Shop</Link>
            <Link to="/dashboard" className="transition hover:text-[#3d8318]">Dashboard</Link>
            <Link to="/deals" className="transition hover:text-[#3d8318]">Deals</Link>
            <Link to="/brands" className="transition hover:text-[#3d8318]">Brands</Link>
            <Link to="/about" className="transition hover:text-[#3d8318]">About</Link>
          </div>
        </div>
      </footer>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
};

export default MainLayout;