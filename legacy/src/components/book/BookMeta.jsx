const BookMeta = ({ label, value }) => (
  <div className="text-sm">
    <p className="uppercase tracking-wide text-xs text-[var(--color-muted)]">
      {label}
    </p>
    <p className="font-semibold">{value}</p>
  </div>
);

export default BookMeta;
