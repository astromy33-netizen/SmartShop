import { useTranslation } from "react-i18next";
import { useAppDispatch } from "../../app/hooks";
import { addToCart } from "../../features/cart/cartSlice";
import ProductCard from "../ProductCard";

const BookCard = ({ book }) => {
  const { i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const localizedTitle =
    i18n.language === "kg"
      ? book.titleKg
      : i18n.language === "ru"
      ? book.titleRu
      : book.titleEn;
  const title = localizedTitle || book.title || book.name || "Untitled";
  const id = book.id || book._id;
  const slug = title ? encodeURIComponent(title) : "";

  return (
    <ProductCard
      title={title}
      author={book.author}
      price={book.price}
      rating={book.ratingAvg}
      image={book.cover}
      to={id ? `/book/${id}` : slug ? `/book/${slug}` : "/catalog"}
      onAdd={() => dispatch(addToCart(book))}
    />
  );
};

export default BookCard;
