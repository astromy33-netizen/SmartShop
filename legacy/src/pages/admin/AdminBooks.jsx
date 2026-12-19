import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  fetchBooks,
  createBook,
  updateBook,
  deleteBook,
} from "../../features/books/booksSlice";
import AdminBookForm from "../../components/admin/AdminBookForm";
import AdminBooksTable from "../../components/admin/AdminBooksTable";
import { pushToast } from "../../features/toast/toastSlice";

const AdminBooks = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const books = useAppSelector((state) => state.books.items);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  const handleSubmit = (form) => {
    if (selected) {
      dispatch(updateBook({ id: selected.id, payload: form }));
      setSelected(null);
      dispatch(pushToast({ message: t("toast.bookUpdated") }));
    } else {
      dispatch(
        createBook({
          ...form,
          createdAt: new Date().toISOString(),
        })
      );
      dispatch(pushToast({ message: t("toast.bookCreated") }));
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl">{t("adminLabels.booksCrud")}</h1>
      <AdminBookForm selected={selected} onSubmit={handleSubmit} />
      <AdminBooksTable
        books={books}
        onEdit={(book) => setSelected(book)}
        onDelete={(id) => dispatch(deleteBook(id))}
      />
    </div>
  );
};

export default AdminBooks;
