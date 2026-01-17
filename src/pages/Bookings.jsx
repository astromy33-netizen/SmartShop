import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchBookings, createBooking } from "../features/bookings/bookingsSlice";
import { fetchBooks } from "../features/books/booksSlice";
import { pushToast } from "../features/toast/toastSlice";
import BookingForm from "../components/bookings/BookingForm";
import BookingCard from "../components/bookings/BookingCard";
import Select from "../components/ui/Select";
import EmptyState from "../components/ui/EmptyState";

const Bookings = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const bookings = useAppSelector((state) => state.bookings.items);
  const books = useAppSelector((state) => state.books.items);
  const [bookId, setBookId] = useState("");

  useEffect(() => {
    dispatch(fetchBookings());
    dispatch(fetchBooks());
  }, [dispatch]);

  const userBookings = bookings.filter((booking) => booking.userId === user.id);
  const bookOptions = useMemo(
    () =>
      books.map((book) => ({
        value: book.id,
        label: book.titleEn,
      })),
    [books]
  );

  const handleSubmit = (form) => {
    if (!bookId) {
      dispatch(pushToast({ message: t("toast.selectBook") }));
      return;
    }
    dispatch(
      createBooking({
        userId: user.id,
        bookId,
        dateTime: form.dateTime,
        notes: form.notes,
        createdAt: new Date().toISOString(),
      })
    );
    dispatch(pushToast({ message: t("toast.bookingCreated") }));
  };

  return (
    <section className="container-app py-10 space-y-6">
      <h1 className="font-display text-3xl">{t("pages.bookings")}</h1>
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-4">
          <Select
            label={t("labels.selectBook")}
            value={bookId}
            options={[
              { value: "", label: t("labels.chooseBook") },
              ...bookOptions,
            ]}
            onChange={(event) => setBookId(event.target.value)}
          />
          <BookingForm onSubmit={handleSubmit} />
        </div>
        <div className="space-y-4">
          {userBookings.length ? (
            userBookings.map((booking) => {
              const book = books.find(
                (item) => String(item.id) === String(booking.bookId)
              );
              return (
                <BookingCard
                  key={booking.id}
                  booking={booking}
                  bookTitle={book?.titleEn || "Book"}
                />
              );
            })
          ) : (
            <EmptyState title={t("misc.emptyState")} subtitle={t("labels.bookNow")} />
          )}
        </div>
      </div>
    </section>
  );
};

export default Bookings;
