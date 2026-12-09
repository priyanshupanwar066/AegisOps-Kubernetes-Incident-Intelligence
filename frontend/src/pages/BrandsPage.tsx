import SectionTitle from '../components/common/SectionTitle';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { useAppSelector } from '../hooks/storeHooks';

/** Restyled to match the "market crate" identity — see HomePage.tsx design notes. */

const stampColors = ['#2F9E63', '#F2A93B', '#E2543F'];

const BrandsPage = () => {
  useDocumentTitle('Brands');
  const { trending } = useAppSelector((s) => s.products);

  const brands = Array.from(new Set(trending.map((t) => t.brand))).slice(0, 24);

  return (
    <div className="space-y-8 bg-[#FBF7EE]">
      <div className="rounded-[2rem] border border-[#16342A]/10 bg-white p-7 shadow-sm">
        <SectionTitle title="Trusted brands" description="Shop from reliable names with strong quality standards and premium consistency." />
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative overflow-hidden rounded-[1.5rem] bg-[#16342A] p-6 text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{ backgroundImage: 'radial-gradient(circle, #FBF7EE 1px, transparent 1px)', backgroundSize: '18px 18px' }}
            />
            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#F2A93B]">Curated labels</p>
              <h2 className="mt-3 font-[Fraunces,serif] text-2xl font-semibold text-[#FBF7EE]">
                From everyday essentials to fresh favourites, every brand is reviewed for trust.
              </h2>
            </div>
          </div>
          <div className="rounded-[1.5rem] border-2 border-dashed border-[#2F9E63]/40 bg-[#2F9E63]/5 p-6">
            <p className="font-[Fraunces,serif] text-sm font-semibold text-[#2F9E63]">Why shoppers trust these brands</p>
            <ul className="mt-4 space-y-3 text-sm text-[#16342A]/70">
              <li className="flex gap-2"><span className="text-[#2F9E63]">•</span> Clear stock availability and honest pricing</li>
              <li className="flex gap-2"><span className="text-[#2F9E63]">•</span> Detailed product information with reviews</li>
              <li className="flex gap-2"><span className="text-[#2F9E63]">•</span> Fast fulfilment and easy replacements</li>
            </ul>
          </div>
        </div>
      </div>

      {brands.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-[2rem] border border-dashed border-[#16342A]/15 bg-white py-16 text-center">
          <p className="font-[Fraunces,serif] text-lg font-semibold text-[#16342A]">No brands to show yet</p>
          <p className="max-w-sm text-sm text-[#16342A]/60">Trending products will populate this shelf as soon as they're available.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {brands.map((b, i) => (
            <div
              key={b}
              className="rounded-[1.5rem] border border-[#16342A]/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl font-[Fraunces,serif] font-semibold text-white"
                  style={{ backgroundColor: stampColors[i % stampColors.length] }}
                >
                  {b?.[0]?.toUpperCase()}
                </div>
                <div>
                  <div className="font-[Fraunces,serif] text-sm font-semibold text-[#16342A]">{b}</div>
                  <div className="text-xs text-[#16342A]/50">Popular on Cartix</div>
                </div>
              </div>
              <div className="mt-4 rounded-2xl bg-[#FBF7EE] px-3 py-2 text-xs text-[#16342A]/60">
                Quality-first • quick delivery • trusted support
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BrandsPage;