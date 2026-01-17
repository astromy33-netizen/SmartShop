import { Link } from "react-router-dom";
import RatingStars from "../ui/RatingStars";
import PriceBadge from "../ui/PriceBadge";

const BookPreview = ({ book, title }) => (
  <Link
    to={`/book/${book.id}`}
    className="flex items-center gap-4 rounded-2xl bg-[var(--color-surface)] p-4 shadow-lifted"
  >
    <img
      src={book.cover}
      alt={title}
      className="h-20 w-16 rounded-lg object-cover"
    />
    <div className="flex-1">
      <h4 className="font-semibold">{title}</h4>
      <p className="text-sm text-[var(--color-muted)]">{book.author}</p>
      <RatingStars value={Math.round(book.ratingAvg || 0)} />
    </div>
    <PriceBadge value={book.price} />
  </Link>
);

export default BookPreview;
