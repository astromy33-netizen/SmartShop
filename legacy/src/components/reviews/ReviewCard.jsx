import { Star } from "lucide-react";
import { formatDate } from "../../utils/format";

const ReviewCard = ({ review }) => {
  const initial = review.userName?.trim()?.[0]?.toUpperCase() || "U";
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="rounded-2xl bg-white p-4 shadow-[0_16px_32px_rgba(15,23,42,0.08)]">
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-amber-400/70 to-orange-500/70 text-white grid place-items-center font-semibold">
          {initial}
        </div>
        <div className="flex-1 space-y-1">
          <div className="flex items-center justify-between">
            <p className="font-semibold">{review.userName}</p>
            <div className="flex items-center gap-1">
              {stars.map((value) => (
                <Star
                  key={value}
                  className={`h-4 w-4 ${
                    value <= review.rating
                      ? "fill-amber-400 text-amber-400"
                      : "text-slate-200"
                  }`}
                />
              ))}
            </div>
          </div>
          <p className="text-xs text-[var(--color-muted)]">
            {formatDate(review.createdAt)}
          </p>
          <p className="text-sm text-slate-600">{review.text}</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
