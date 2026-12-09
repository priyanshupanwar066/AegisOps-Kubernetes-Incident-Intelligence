import SectionTitle from '../components/common/SectionTitle';
import useDocumentTitle from '../hooks/useDocumentTitle';

/**
 * Restyled to the "Cartix quick-commerce" system — see HomePage.tsx design
 * notes for the palette.
 */

const deals = [
  { title: 'Flash sale', description: 'Up to 40% off on fresh produce, dairy and pantry staples.', badge: 'Ends today', tone: 'dark' as const },
  { title: 'Buy more, save more', description: 'Bulk discounts on household and weekly essentials.', badge: 'Best value', tone: 'green' as const },
  { title: 'Free delivery', description: 'Enjoy free delivery for baskets above $30 in eligible areas.', badge: 'New', tone: 'yellow' as const },
];

const toneMap = {
  green: { border: 'border-[#54B226]/25', bg: 'bg-[#54B226]/8', badge: 'bg-[#54B226] text-white' },
  yellow: { border: 'border-[#F8CB45]/40', bg: 'bg-[#F8CB45]/12', badge: 'bg-[#F8CB45] text-[#1F1F1F]' },
  dark: { border: 'border-black/10', bg: 'bg-black/[0.03]', badge: 'bg-[#1F1F1F] text-white' },
} as const;

const DealsPage = () => {
  useDocumentTitle('Deals');

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-7">
        <SectionTitle title="Today's deals" description="Curated savings that make weekly shopping feel effortless." />
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl bg-[#1F1F1F] p-6 text-white">
            <span className="inline-flex w-fit rounded-full bg-[#F8CB45] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#1F1F1F]">
              Limited time
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-white">
              Save on essentials without sacrificing quality.
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/70">
              From snacks to pantry staples and fridge favourites, discover discounts that are easy to love.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-dashed border-[#54B226]/40 bg-[#54B226]/5 p-6">
            <p className="text-sm font-extrabold text-[#3d8318]">Offer details</p>
            <ul className="mt-4 space-y-3 text-sm text-[#1F1F1F]/70">
              <li className="flex gap-2"><span className="text-[#54B226]">•</span> Price drops updated every morning</li>
              <li className="flex gap-2"><span className="text-[#54B226]">•</span> Timed deals shown clearly on product cards</li>
              <li className="flex gap-2"><span className="text-[#54B226]">•</span> Express checkout for same-day essentials</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {deals.map((deal) => {
          const t = toneMap[deal.tone];
          return (
            <div
              key={deal.title}
              className={`rounded-2xl border ${t.border} ${t.bg} p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md`}
            >
              <div className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide shadow-sm ${t.badge}`}>
                {deal.badge}
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-[#1F1F1F]">{deal.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#1F1F1F]/60">{deal.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DealsPage;