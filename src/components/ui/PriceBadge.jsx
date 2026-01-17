import { formatPrice } from "../../utils/format";

const PriceBadge = ({ value }) => (
  <span className="inline-flex items-center rounded-full bg-[var(--color-accent)] px-3 py-1 text-xs uppercase tracking-wide text-white">
    {formatPrice(value)}
  </span>
);

export default PriceBadge;
