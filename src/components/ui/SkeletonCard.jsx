const SkeletonCard = () => (
  <div className="animate-pulse rounded-2xl bg-[var(--color-surface)] p-4 shadow-lifted">
    <div className="h-40 rounded-lg bg-black/10" />
    <div className="mt-4 h-4 w-3/4 bg-black/10" />
    <div className="mt-2 h-3 w-1/2 bg-black/10" />
  </div>
);

export default SkeletonCard;
