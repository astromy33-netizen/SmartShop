import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Star } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { createReview } from "../../features/reviews/reviewsSlice";
import Button from "../ui/Button";

const ReviewForm = ({ bookId }) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");

  if (!user) {
    return (
      <p className="text-sm text-[var(--color-muted)]">
        {t("labels.loginToReview")}
      </p>
    );
  }

  const submit = (event) => {
    event.preventDefault();
    dispatch(
      createReview({
        bookId,
        userId: user.id,
        userName: user.name,
        rating,
        text,
        createdAt: new Date().toISOString(),
      })
    );
    setText("");
    setRating(0);
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-wide text-[var(--color-muted)]">
          {t("misc.rating")}
        </p>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              onMouseEnter={() => setHover(value)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(value)}
              className="p-1 transition"
              aria-label={`${value}`}
            >
              <Star
                className={`h-5 w-5 ${
                  (hover || rating) >= value
                    ? "fill-amber-400 text-amber-400"
                    : "text-slate-300"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
      <textarea
        className="w-full rounded-xl border border-black/10 bg-white px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/30"
        placeholder={t("labels.reviewPlaceholder")}
        value={text}
        onChange={(event) => setText(event.target.value)}
        rows={4}
      />
      <Button
        type="submit"
        variant="ghost"
        disabled={!rating || !text.trim()}
        className="rounded-full px-5"
      >
        {t("labels.sendReview")}
      </Button>
    </form>
  );
};

export default ReviewForm;
