import { useTranslation } from "react-i18next";
import BookMeta from "./BookMeta";

const BookSpecs = ({ book }) => {
  const { t } = useTranslation();

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <BookMeta label={t("labels.pages")} value={book.pages} />
      <BookMeta label={t("labels.language")} value={book.language} />
      <BookMeta label={t("labels.category")} value={book.category} />
      <BookMeta label={t("labels.year")} value={book.publishedYear} />
    </div>
  );
};

export default BookSpecs;
