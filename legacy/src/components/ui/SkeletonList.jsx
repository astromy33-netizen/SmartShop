const SkeletonList = ({ count = 6 }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {Array.from({ length: count }).map((_, index) => (
      <div
        key={`skeleton-${index}`}
        className="animate-pulse rounded-2xl bg-[var(--color-surface)] p-4 shadow-lifted"
      >
        <div className="h-32 rounded-lg bg-black/10" />
        <div className="mt-4 h-4 w-3/4 bg-black/10" />
        <div className="mt-2 h-3 w-1/2 bg-black/10" />
      </div>
    ))}
  </div>
);

export default SkeletonList;
