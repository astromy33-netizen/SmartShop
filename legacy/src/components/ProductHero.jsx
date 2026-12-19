import { Heart } from "lucide-react";
import { useTranslation } from "react-i18next";
import Button from "./ui/Button";
import PriceBadge from "./ui/PriceBadge";
import RatingStars from "./ui/RatingStars";

const ProductHero = ({
  title,
  author,
  price,
  rating,
  cover,
  onBuy,
  onAddToCart,
  onToggleFavorite,
  isFavorite,
}) => {
  const { t } = useTranslation();

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
      <div className="group relative overflow-hidden rounded-3xl bg-white shadow-[0_22px_50px_rgba(15,23,42,0.14)]">
        <img
          src={cover}
          alt={title}
          className="h-[420px] w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <h1 className="font-display text-3xl lg:text-4xl">{title}</h1>
          <p className="text-sm text-[var(--color-muted)]">{author}</p>
          <RatingStars value={Math.round(rating || 0)} />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <PriceBadge value={price} />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={onBuy} className="w-full sm:w-auto">
            {t("misc.buyNow")}
          </Button>
          <Button
            variant="ghost"
            onClick={onAddToCart}
            className="w-full sm:w-auto"
          >
            {t("misc.addToCart")}
          </Button>
          <button
            type="button"
            onClick={onToggleFavorite}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white shadow transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/50"
            aria-pressed={isFavorite}
          >
            <Heart
              className={`h-5 w-5 ${isFavorite ? "fill-[var(--color-accent)]" : ""}`}
            />
            <span className="sr-only">{t("misc.favorites")}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductHero;
