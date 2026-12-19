import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchFavorites } from "../features/favorites/favoritesSlice";
import { fetchBooks } from "../features/books/booksSlice";
import FavoritesList from "../components/favorites/FavoritesList";
import EmptyState from "../components/ui/EmptyState";

const Favorites = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const { entry } = useAppSelector((state) => state.favorites);
  const books = useAppSelector((state) => state.books.items);

  useEffect(() => {
    if (user) {
      dispatch(fetchFavorites(user.id));
      dispatch(fetchBooks());
    }
  }, [dispatch, user]);

  const favoriteBooks = books.filter((book) =>
    entry?.bookIds?.map(String).includes(String(book.id))
  );

  if (!favoriteBooks.length) {
    return (
      <section className="container-app py-10">
        <EmptyState title={t("misc.emptyState")} subtitle={t("pages.favorites")} />
      </section>
    );
  }

  return (
    <section className="container-app py-10 space-y-6">
      <h1 className="font-display text-3xl">{t("pages.favorites")}</h1>
      <FavoritesList books={favoriteBooks} />
    </section>
  );
};

export default Favorites;
