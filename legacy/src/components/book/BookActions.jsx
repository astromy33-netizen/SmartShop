import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { addToCart } from "../../features/cart/cartSlice";
import { toggleFavorite } from "../../features/favorites/favoritesSlice";
import Button from "../ui/Button";

const BookActions = ({ book }) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const favorites = useAppSelector((state) => state.favorites.entry);
  const isFavorite = favorites?.bookIds
    ?.map(String)
    .includes(String(book.id));

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button onClick={() => dispatch(addToCart(book))}>
        {t("misc.addToCart")}
      </Button>
      <Button variant="ghost">{t("misc.buyNow")}</Button>
      {user && (
        <button
          className="text-xs uppercase tracking-wide"
          onClick={() =>
            dispatch(toggleFavorite({ userId: user.id, bookId: book.id }))
          }
        >
          {isFavorite ? `★ ${t("misc.remove")}` : `☆ ${t("misc.favorites")}`}
        </button>
      )}
    </div>
  );
};

export default BookActions;
