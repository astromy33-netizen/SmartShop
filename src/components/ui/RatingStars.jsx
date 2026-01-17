const RatingStars = ({ value = 0 }) => {
  const stars = Array.from({ length: 5 }, (_, index) => index + 1);
  return (
    <div className="flex items-center gap-1 text-xs">
      {stars.map((star) => (
        <span
          key={star}
          className={star <= value ? "text-amber-500" : "text-black/20"}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default RatingStars;
