import { useTranslation } from "react-i18next";

const AdminBooksTable = ({ books, onEdit, onDelete }) => {
  const { t } = useTranslation();

  return (
    <div className="overflow-x-auto rounded-2xl bg-[var(--color-surface)] shadow-lifted">
      <table className="min-w-full text-sm">
        <thead className="text-left uppercase tracking-wide text-xs text-[var(--color-muted)]">
          <tr>
            <th className="px-4 py-3">{t("labels.title")}</th>
            <th className="px-4 py-3">{t("labels.author")}</th>
            <th className="px-4 py-3">{t("labels.price")}</th>
            <th className="px-4 py-3">{t("labels.actions")}</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id} className="border-t border-black/5">
              <td className="px-4 py-3">{book.titleEn}</td>
              <td className="px-4 py-3">{book.author}</td>
              <td className="px-4 py-3">{book.price}</td>
              <td className="px-4 py-3 space-x-2">
                <button
                  className="text-xs uppercase tracking-wide"
                  onClick={() => onEdit(book)}
                >
                  {t("adminLabels.edit")}
                </button>
                <button
                  className="text-xs uppercase tracking-wide text-[var(--color-accent)]"
                  onClick={() => onDelete(book.id)}
                >
                  {t("adminLabels.delete")}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminBooksTable;
