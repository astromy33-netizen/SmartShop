const EmptyState = ({ title, subtitle }) => (
  <div className="rounded-2xl border border-dashed border-black/10 p-8 text-center">
    <h3 className="font-display text-lg">{title}</h3>
    <p className="text-sm text-[var(--color-muted)]">{subtitle}</p>
  </div>
);

export default EmptyState;
