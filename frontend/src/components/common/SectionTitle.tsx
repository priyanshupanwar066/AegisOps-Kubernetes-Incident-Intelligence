const SectionTitle = ({ title, description }: { title: string; description?: string }) => (
  <div className="mb-6">
    <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#54B226]">Explore</p>
    <h2 className="mt-1 text-2xl font-extrabold text-[#1F1F1F] sm:text-3xl">{title}</h2>
    {description && <p className="mt-2 max-w-2xl text-sm leading-6 text-[#1F1F1F]/60">{description}</p>}
  </div>
);

export default SectionTitle;