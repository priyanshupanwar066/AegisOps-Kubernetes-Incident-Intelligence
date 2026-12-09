import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/storeHooks';
import { fetchHighlights, fetchTrending, fetchBestSellers, fetchCategories } from '../store/slices/productSlice';
import ProductCard from '../components/common/ProductCard';
import SectionTitle from '../components/common/SectionTitle';
import useDocumentTitle from '../hooks/useDocumentTitle';

/**
 * DESIGN SYSTEM — "Cartix quick-commerce" (applied across every page)
 * ---------------------------------------------------------------------
 *   yellow  #F8CB45  — highlights, badges, deal timers
 *   green   #54B226  — CTAs, prices, delivery/savings messaging
 *   ink     #1F1F1F  — primary text, dark surfaces
 *   white   #FFFFFF  — cards
 *   gray-bg #F1F3F6  — page background / inputs
 *
 * This page no longer renders its own logo, search bar, or "delivery in
 * X minutes" header bar — that's already the site's global header, so
 * duplicating it here was redundant and pushed this page narrower than
 * every other page. Same as ShopPage/CartPage/etc. below, this page just
 * returns its content directly (`space-y-8`, no inner max-width wrapper),
 * so it fills the exact same width as the rest of the site.
 */

const CATEGORY_ICONS: Record<string, string> = {
  fruit: '🍎',
  vegetable: '🥦',
  dairy: '🥛',
  egg: '🥚',
  bakery: '🍞',
  beverage: '🥤',
  snack: '🍿',
  grocery: '🧺',
  household: '🧹',
  home: '🧹',
  kitchen: '🍳',
  personal: '🧴',
  baby: '🍼',
  meat: '🍗',
  seafood: '🐟',
  cleaning: '🧼',
};

const iconFor = (name: string) => {
  const key = Object.keys(CATEGORY_ICONS).find((k) => name.toLowerCase().includes(k));
  return key ? CATEGORY_ICONS[key] : '🛒';
};

const TimerPill = () => {
  const [seconds, setSeconds] = useState(9 * 60 + 42);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 9 * 60 + 42));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#1F1F1F] px-2.5 py-1 text-xs font-bold text-[#F8CB45]">
      ⏱ {mm}:{ss}
    </span>
  );
};

const HomePage = () => {
  const dispatch = useAppDispatch();
  const { featured, trending, bestSellers, categories } = useAppSelector((state) => state.products);

  useDocumentTitle('Home');

  useEffect(() => {
    dispatch(fetchHighlights());
    dispatch(fetchTrending());
    dispatch(fetchBestSellers());
    dispatch(fetchCategories());
  }, [dispatch]);

  const promoBanners = [
    { title: 'Fruits & Veggies', sub: 'Fresh cuts, up to 40% off', bg: '#54B226', fg: '#FFFFFF' },
    { title: 'Dairy & Breakfast', sub: 'Milk, bread & eggs daily', bg: '#F8CB45', fg: '#1F1F1F' },
    { title: 'Snacks Sale', sub: 'Buy 1 Get 1 on chips', bg: '#1F1F1F', fg: '#F8CB45' },
  ];

  const trustPoints = [
    { title: 'Quality guaranteed', text: 'Every item checked before it leaves the store.', icon: '✔️' },
    { title: 'Fast delivery', text: 'Dark stores near you keep it quick, every time.', icon: '⚡' },
    { title: 'Easy returns', text: 'Wrong or damaged item? Refunded, no questions.', icon: '↩️' },
  ];

  return (
    <div className="space-y-8">
      {/* HERO */}
      <div className="overflow-hidden rounded-2xl bg-[#1F1F1F] p-6 shadow-sm sm:p-10">
        <div className="flex flex-col gap-3 sm:max-w-xl">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#F8CB45] px-3 py-1 text-xs font-bold text-[#1F1F1F]">
            ⚡ Delivery in minutes
          </span>
          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Groceries and daily essentials, delivered fast.
          </h1>
          <p className="text-sm leading-6 text-white/70">
            Fresh produce, pantry staples and household goods — picked, checked and on your step before the kettle boils.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/shop"
              className="rounded-full bg-[#54B226] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#489a20]"
            >
              Start shopping
            </Link>
            <Link
              to="/deals"
              className="rounded-full border border-white/25 px-6 py-3 text-sm font-bold text-white transition hover:border-white/60"
            >
              Today's deals
            </Link>
          </div>
        </div>
      </div>

      {/* CATEGORY GRID */}
      <section>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-8">
          {categories.slice(0, 16).map((c) => (
            <Link
              key={c._id}
              to={`/category/${c.slug}`}
              className="flex flex-col items-center gap-1.5 rounded-xl border border-black/5 bg-white p-2 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#F1F3F6] text-2xl">
                {iconFor(c.name)}
              </div>
              <span className="line-clamp-2 text-[11px] font-semibold leading-tight text-[#1F1F1F]">
                {c.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* PROMO BANNERS */}
      <section className="grid gap-3 sm:grid-cols-3">
        {promoBanners.map((b) => (
          <div
            key={b.title}
            className="flex flex-col justify-between rounded-2xl p-4 shadow-sm"
            style={{ backgroundColor: b.bg, color: b.fg }}
          >
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide opacity-70">Limited time</p>
              <p className="mt-1 text-lg font-extrabold leading-tight">{b.title}</p>
              <p className="mt-0.5 text-xs font-medium opacity-80">{b.sub}</p>
            </div>
            <span className="mt-4 inline-block w-fit rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[#1F1F1F]">
              Shop now →
            </span>
          </div>
        ))}
      </section>

      {/* DEAL OF THE DAY */}
      <section className="rounded-2xl border border-black/5 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-extrabold text-[#1F1F1F]">Deal of the day</h2>
            <TimerPill />
          </div>
          <Link to="/deals" className="text-xs font-bold text-[#54B226]">
            See all
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1">
          {featured.slice(0, 8).map((p) => (
            <div key={p._id} className="w-36 flex-shrink-0 sm:w-40">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* TRENDING RAIL */}
      <section className="rounded-2xl border border-black/5 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-3 flex items-center justify-between">
          <SectionTitle title="Trending now" description="What everyone's ordering right now." />
          <Link to="/shop?sort=trending" className="whitespace-nowrap text-xs font-bold text-[#54B226]">
            See all
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1">
          {trending.slice(0, 10).map((p) => (
            <div key={p._id} className="w-36 flex-shrink-0 sm:w-40">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="grid gap-3 sm:grid-cols-3">
        {trustPoints.map((t) => (
          <div key={t.title} className="flex items-start gap-3 rounded-2xl border border-black/5 bg-white p-4 shadow-sm">
            <span className="text-2xl">{t.icon}</span>
            <div>
              <h3 className="text-sm font-extrabold text-[#1F1F1F]">{t.title}</h3>
              <p className="mt-0.5 text-xs leading-5 text-[#1F1F1F]/60">{t.text}</p>
            </div>
          </div>
        ))}
      </section>

      {/* BEST SELLERS GRID */}
      <section className="rounded-2xl border border-black/5 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-3 flex items-center justify-between">
          <SectionTitle title="Best sellers" description="The products our users keep coming back for." />
          <Link to="/shop?sort=bestsellers" className="whitespace-nowrap text-xs font-bold text-[#54B226]">
            See all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {bestSellers.slice(0, 12).map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </section>

      {/* APP DOWNLOAD BAND */}
      <section className="overflow-hidden rounded-2xl bg-[#1F1F1F] p-6 text-center shadow-sm sm:p-8 sm:text-left">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <p className="text-xl font-extrabold text-[#F8CB45]">Get the Cartix app</p>
            <p className="mt-1 text-sm text-white/70">
              Faster reordering, live order tracking and app-only deals.
            </p>
          </div>
          <div className="flex gap-2">
            <span className="rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#1F1F1F]">App Store</span>
            <span className="rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#1F1F1F]">Play Store</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;