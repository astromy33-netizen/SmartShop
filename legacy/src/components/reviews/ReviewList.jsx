import ReviewCard from "./ReviewCard";

const ReviewList = ({ reviews }) => (
  <div className="grid gap-4">
    {reviews.map((review, index) => (
      <ReviewCard key={review.id ?? `review-${index}`} review={review} />
    ))}
  </div>
);

export default ReviewList;
