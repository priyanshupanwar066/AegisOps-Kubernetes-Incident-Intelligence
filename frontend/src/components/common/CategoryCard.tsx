import { Link } from 'react-router-dom';

const CategoryCard = ({ name, slug }: { name: string; slug: string }) => (
  <Link
    to={`/shop?category=${slug}`}
    className="group flex flex-col items-center gap-2 rounded-2xl border border-black/5 bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
  >
    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#54B226] text-lg font-extrabold text-white shadow-sm">
      {name[0]}
    </div>
    <h4 className="text-sm font-bold text-[#1F1F1F]">{name}</h4>
    <p className="text-xs text-[#1F1F1F]/50">Explore {name}</p>
  </Link>
);

export default CategoryCard;