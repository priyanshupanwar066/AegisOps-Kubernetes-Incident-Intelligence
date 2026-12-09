import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/storeHooks';
import { fetchProducts, fetchCategories } from '../store/slices/productSlice';
import ProductCard from '../components/common/ProductCard';
import useDocumentTitle from '../hooks/useDocumentTitle';

/**
 * Restyled to the "Cartix quick-commerce" system — see HomePage.tsx design
 * notes for the palette. All state, handlers, and data flow are unchanged —
 * only markup/classes.
 */

const Tag = ({
  label,
  tone = 'green',
}: {
  label: string;
  tone?: 'green' | 'yellow';
}) => {
  const toneMap = {
    green: 'bg-[#54B226] text-white',
    yellow: 'bg-[#F8CB45] text-[#1F1F1F]',
  } as const;
  return (
    <span className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${toneMap[tone]}`}>
      {label}
    </span>
  );
};

const ShopPage = () => {
  const dispatch = useAppDispatch();
  const { items, status, page, pages, categories } = useAppSelector((state) => state.products);
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [brand, setBrand] = useState(searchParams.get('brand') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');

  useDocumentTitle('Shop');

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    const query = `?page=${searchParams.get('page') || 1}${category ? `&category=${category}` : ''}${brand ? `&brand=${brand}` : ''}${search ? `&search=${encodeURIComponent(search)}` : ''}`;
    dispatch(fetchProducts(query));
  }, [dispatch, category, brand, searchParams, search]);

  const pageNumbers = useMemo(() => Array.from({ length: pages }, (_, i) => i + 1), [pages]);

  const activeCategory = categories.find((cat) => cat.slug === category);

  const categoryHero = category
    ? {
        title: activeCategory?.name || 'Curated collection',
        description: `A focused selection of ${activeCategory?.name || 'products'} curated for faster shopping and better value.`,
        tag: 'In focus',
      }
    : {
        title: 'Shop the full store',
        description: 'Search, filter and discover everyday essentials from fresh groceries to household favourites.',
        tag: 'Full catalog',
      };

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    setSearchParams({ page: '1', category, brand, search });
  };

  const applyCategory = (nextCategory: string) => {
    setCategory(nextCategory);
    setSearchParams({ page: '1', category: nextCategory, brand, search });
  };

  return (
    <div className="space-y-8">
      {/* HERO */}
      <div className="rounded-2xl bg-[#1F1F1F] p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Tag label={categoryHero.tag} tone="yellow" />
            <h1 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">{categoryHero.title}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">{categoryHero.description}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">
            <div className="text-lg font-extrabold text-[#F8CB45]">{items.length}</div>
            <div className="text-white/50">products available</div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* FILTER SIDEBAR */}
        <aside className="h-fit space-y-6 rounded-2xl border border-black/5 bg-white p-5 shadow-sm lg:sticky lg:top-4">
          <div>
            <h3 className="text-base font-extrabold text-[#1F1F1F]">Refine your search</h3>
            <p className="mt-1 text-xs text-[#1F1F1F]/60">Choose a category and filter quickly to find what you need.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => applyCategory('')}
              className={`rounded-full px-3 py-2 text-sm font-semibold transition ${
                !category ? 'bg-[#54B226] text-white shadow-sm' : 'bg-[#F1F3F6] text-[#1F1F1F]/70 hover:bg-black/10'
              }`}
            >
              All
            </button>
            {categories.slice(0, 6).map((cat) => (
              <button
                key={cat._id}
                type="button"
                onClick={() => applyCategory(cat.slug)}
                className={`rounded-full px-3 py-2 text-sm font-semibold transition ${
                  category === cat.slug ? 'bg-[#54B226] text-white shadow-sm' : 'bg-[#F1F3F6] text-[#1F1F1F]/70 hover:bg-black/10'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <form onSubmit={handleSearch} className="space-y-4">
            <div className="h-px bg-black/5" />
            <div>
              <label className="block text-sm font-semibold text-[#1F1F1F]">Search</label>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="mt-2 w-full rounded-xl border border-black/10 bg-[#F1F3F6] px-4 py-3 text-sm text-[#1F1F1F] outline-none transition focus:border-[#54B226] focus:bg-white"
                placeholder="Search products"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#1F1F1F]">Category</label>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="mt-2 w-full rounded-xl border border-black/10 bg-[#F1F3F6] px-4 py-3 text-sm text-[#1F1F1F] outline-none transition focus:border-[#54B226] focus:bg-white"
              >
                <option value="">All categories</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat.slug}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#1F1F1F]">Brand</label>
              <input
                value={brand}
                onChange={(event) => setBrand(event.target.value)}
                className="mt-2 w-full rounded-xl border border-black/10 bg-[#F1F3F6] px-4 py-3 text-sm text-[#1F1F1F] outline-none transition focus:border-[#54B226] focus:bg-white"
                placeholder="Brand name"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#54B226] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#489a20]"
            >
              Apply filters
            </button>
          </form>
        </aside>

        {/* RESULTS */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/5 bg-white p-4 shadow-sm">
            <div>
              <p className="text-sm font-extrabold text-[#1F1F1F]">Results</p>
              <p className="text-xs text-[#1F1F1F]/50">Displaying {items.length} products • Page {page} of {pages}</p>
            </div>
            <Tag label={category ? 'Focused category view' : 'Full catalog view'} tone="green" />
          </div>

          {status === 'loading' ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="h-80 animate-pulse rounded-2xl bg-black/5" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-black/10 bg-white py-16 text-center">
              <Tag label="No results" tone="yellow" />
              <p className="max-w-sm text-sm text-[#1F1F1F]/60">
                No products match these filters. Try a different search term, category, or brand.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

          {pages > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              {pageNumbers.map((pageNumber) => (
                <button
                  key={pageNumber}
                  onClick={() => setSearchParams({ ...Object.fromEntries(searchParams.entries()), page: String(pageNumber) })}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    pageNumber === page ? 'bg-[#54B226] text-white shadow-sm' : 'bg-white text-[#1F1F1F]/70 hover:bg-black/5'
                  }`}
                >
                  {pageNumber}
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ShopPage;