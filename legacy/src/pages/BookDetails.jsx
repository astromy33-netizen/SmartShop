import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchBookById, fetchBooks } from "../features/books/booksSlice";
import { fetchReviews, clearReviews } from "../features/reviews/reviewsSlice";
import { fetchFavorites } from "../features/favorites/favoritesSlice";
import BookDescription from "../components/book/BookDescription";
import ReviewList from "../components/reviews/ReviewList";
import ReviewForm from "../components/reviews/ReviewForm";
import SkeletonList from "../components/ui/SkeletonList";
import EmptyState from "../components/ui/EmptyState";
import { Link, useNavigate } from "react-router-dom";
import ProductHero from "../components/ProductHero";
import ProductInfoPills from "../components/ProductInfoPills";
import { addToCart } from "../features/cart/cartSlice";
import { toggleFavorite } from "../features/favorites/favoritesSlice";

const BookDetails = () => {
  const { id } = useParams();
  const { i18n, t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { selected, status, items } = useAppSelector((state) => state.books);
  const reviews = useAppSelector((state) => state.reviews.items);
  const user = useAppSelector((state) => state.auth.user);
  const favorites = useAppSelector((state) => state.favorites.entry);

  const isNumericId = /^\d+$/.test(id);

  useEffect(() => {
    if (isNumericId) {
      dispatch(fetchBookById(id));
      dispatch(fetchReviews(id));
    }
    if (!items.length) {
      dispatch(fetchBooks());
    }
    if (user) {
      dispatch(fetchFavorites(user.id));
    }
    return () => {
      dispatch(clearReviews());
    };
  }, [dispatch, id, isNumericId, items.length, user]);

  const decodedId = decodeURIComponent(id);
  const fallbackBook = items.find((item) => {
    const matchId =
      String(item.id) === String(id) || String(item._id) === String(id);
    const matchTitle =
      item.title === decodedId ||
      item.titleRu === decodedId ||
      item.titleKg === decodedId ||
      item.titleEn === decodedId;
    return matchId || matchTitle;
  });
  const book = selected || fallbackBook;

  if (status === "loading" || (!book && status !== "failed")) {
    return (
      <section className="container-app py-10">
        <SkeletonList count={3} />
      </section>
    );
  }

  if (!book) {
    return (
      <section className="container-app py-10 space-y-6">
        <EmptyState title={t("labels.bookNotFound")} subtitle={t("misc.emptyState")} />
        <Link
          to="/catalog"
          className="inline-flex items-center justify-center px-4 py-2 bg-[var(--color-accent)] text-white uppercase tracking-wide"
        >
          {t("labels.backToCatalog")}
        </Link>
      </section>
    );
  }

  const localizedTitle =
    i18n.language === "kg"
      ? book.titleKg
      : i18n.language === "ru"
      ? book.titleRu
      : book.titleEn;
  const localizedDescription =
    i18n.language === "kg"
      ? book.descriptionKg
      : i18n.language === "ru"
      ? book.descriptionRu
      : book.descriptionEn;
  const title = localizedTitle || book.title || book.name || "Untitled";
  const description =
    localizedDescription || book.description || book.desc || "";

  const isFavorite = favorites?.bookIds
    ?.map(String)
    .includes(String(book.id));

  const handleAddToCart = () => {
    dispatch(addToCart(book));
  };

  const handleBuyNow = () => {
    dispatch(addToCart(book));
    navigate("/checkout");
  };

  const handleToggleFavorite = () => {
    if (!user) return;
    dispatch(toggleFavorite({ userId: user.id, bookId: book.id }));
  };

  return (
    <section className="container-app py-10 space-y-10">
      <ProductHero
        title={title}
        author={book.author}
        price={book.price}
        rating={book.ratingAvg}
        cover={book.cover || "https://via.placeholder.com/600x800?text=Book"}
        onBuy={handleBuyNow}
        onAddToCart={handleAddToCart}
        onToggleFavorite={handleToggleFavorite}
        isFavorite={isFavorite}
      />
      <ProductInfoPills book={book} />
      <div className="rounded-2xl bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
        <h2 className="font-display text-2xl mb-3">{t("labels.description")}</h2>
        <BookDescription text={description} />
      </div>
      <div className="rounded-2xl bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.08)] space-y-4">
        <h2 className="font-display text-2xl">{t("misc.reviews")}</h2>
        <ReviewForm bookId={id} />
        <ReviewList reviews={reviews} />
      </div>
    </section>
  );
};

export default BookDetails;
