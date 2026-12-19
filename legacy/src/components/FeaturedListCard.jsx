import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import PriceBadge from "./ui/PriceBadge";
import RatingStars from "./ui/RatingStars";

const FeaturedListCard = ({ book, title }) => {
  const { t } = useTranslation();

  return (
    <Link
      to={`/book/${book.id}`}
      className="group flex items-center gap-4 rounded-2xl bg-white/95 p-4 shadow-[0_18px_40px_rgba(15,23,42,0.12)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_50px_rgba(15,23,42,0.2)]"
    >
      <img
        src={book.cover}
        alt={title}
        className="h-20 w-16 rounded-lg object-cover shadow"
      />
      <div className="flex-1 space-y-1">
        <div className="flex items-center gap-2">
          <h4 className="font-semibold text-slate-900">{title}</h4>
          {book.category && (
            <span className="rounded-full border border-black/10 bg-white px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-500">
              {book.category}
            </span>
          )}
        </div>
        <p className="text-xs text-slate-500">{book.author}</p>
        <RatingStars value={Math.round(book.ratingAvg || 0)} />
      </div>
      <div className="shrink-0">
        <PriceBadge value={book.price} />
      </div>
      <span className="sr-only">{t("catalog.title")}</span>
    </Link>
  );
};

export default FeaturedListCard;
