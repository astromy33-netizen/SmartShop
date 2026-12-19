import { BookOpen, Brain, Calendar, Globe } from "lucide-react";
import { useTranslation } from "react-i18next";

const Pill = ({ icon: Icon, label }) => (
  <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm">
    <Icon className="h-4 w-4 text-[var(--color-accent)]" />
    <span>{label}</span>
  </div>
);

const ProductInfoPills = ({ book }) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap gap-3">
      <Pill icon={BookOpen} label={`${t("labels.pages")}: ${book.pages || "-"}`} />
      <Pill icon={Globe} label={`${t("labels.language")}: ${book.language || "-"}`} />
      <Pill icon={Brain} label={`${t("labels.category")}: ${book.category || "-"}`} />
      <Pill icon={Calendar} label={`${t("labels.year")}: ${book.publishedYear || "-"}`} />
    </div>
  );
};

export default ProductInfoPills;
