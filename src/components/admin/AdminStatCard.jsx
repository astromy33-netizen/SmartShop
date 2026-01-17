const AdminStatCard = ({ title, value, subtitle }) => (
  <div className="rounded-2xl bg-[var(--color-surface)] p-5 shadow-lifted">
    <p className="text-xs uppercase tracking-wide text-[var(--color-muted)]">
      {title}
    </p>
    <p className="text-2xl font-semibold">{value}</p>
    <p className="text-xs text-[var(--color-muted)]">{subtitle}</p>
  </div>
);

export default AdminStatCard;
