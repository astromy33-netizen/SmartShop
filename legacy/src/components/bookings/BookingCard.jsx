import { formatDate } from "../../utils/format";

const BookingCard = ({ booking, bookTitle }) => (
  <div className="rounded-2xl bg-[var(--color-surface)] p-4 shadow-lifted space-y-2">
    <p className="font-semibold">{bookTitle}</p>
    <p className="text-sm text-[var(--color-muted)]">
      {formatDate(booking.dateTime)}
    </p>
    <p className="text-sm">{booking.notes}</p>
  </div>
);

export default BookingCard;
