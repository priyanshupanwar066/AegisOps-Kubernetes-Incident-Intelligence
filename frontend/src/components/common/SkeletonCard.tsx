const SkeletonCard = () => (
  <div className="animate-pulse rounded-2xl border border-black/5 bg-white p-4 shadow-sm">
    <div className="aspect-square rounded-xl bg-[#F1F3F6]" />
    <div className="mt-4 h-3 w-1/2 rounded-full bg-[#F1F3F6]" />
    <div className="mt-2 h-4 w-3/4 rounded-full bg-[#F1F3F6]" />
    <div className="mt-4 flex items-center justify-between gap-3">
      <div className="h-6 w-16 rounded-full bg-[#F1F3F6]" />
      <div className="h-9 w-16 rounded-full bg-[#F1F3F6]" />
    </div>
  </div>
);

export default SkeletonCard;