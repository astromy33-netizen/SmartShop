import { ShoppingCart } from "lucide-react";
import RatingStars from "./ui/RatingStars";
import PriceBadge from "./ui/PriceBadge";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const ProductCard = ({ title, author, price, rating, image, onAdd, to }) => {
  const { t } = useTranslation();

  return (
    <Link
      to={to}
      className="group block cursor-pointer overflow-hidden rounded-3xl bg-white shadow-[0_18px_40px_rgba(15,23,42,0.12)] transition hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(15,23,42,0.2)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/60"
      aria-label={title}
    >
      <div className="flex h-full flex-col p-4">
      <div className="overflow-hidden rounded-2xl">
        <img
          src={image}
          alt={title}
          className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="mt-4 space-y-2">
        <h3 className="text-lg font-semibold leading-tight">{title}</h3>
        <p className="text-sm text-slate-500">{author}</p>
        <RatingStars value={Math.round(rating || 0)} />
      </div>
      <div className="mt-auto pt-4 flex items-center justify-between">
        <PriceBadge value={price} />
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:brightness-95 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/60"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onAdd?.();
          }}
        >
          <ShoppingCart className="h-4 w-4" />
          {t("misc.addToCart")}
        </button>
      </div>
      </div>
    </Link>
  );
};

export default ProductCard;
