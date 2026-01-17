import { Search, X } from "lucide-react";
import { useTranslation } from "react-i18next";

const CatalogFilters = ({
  search,
  setSearch,
  category,
  setCategory,
  language,
  setLanguage,
  maxPrice,
  setMaxPrice,
  sort,
  setSort,
  categories = [],
  onResetFilters,
}) => {
  const { t } = useTranslation();

  const chips = [
    search ? { key: "search", label: `${t("labels.search")}: ${search}` } : null,
    category && category !== "all"
      ? { key: "category", label: `${t("labels.category")}: ${category}` }
      : null,
    language && language !== "all"
      ? { key: "language", label: `${t("labels.language")}: ${language}` }
      : null,
    maxPrice
      ? { key: "maxPrice", label: `${t("labels.maxPrice")}: ${maxPrice}` }
      : null,
  ].filter(Boolean);

  const removeChip = (key) => {
    if (key === "search") setSearch("");
    if (key === "category") setCategory("all");
    if (key === "language") setLanguage("all");
    if (key === "maxPrice") setMaxPrice("");
  };

  return (
    <div className="sticky top-4 z-20 space-y-3 md:space-y-4">
      <div className="rounded-2xl border border-black/10 bg-white/95 p-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)] backdrop-blur">
        <div className="grid gap-4 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] md:grid-cols-2">
          <label className="relative">
            <span className="sr-only">{t("labels.search")}</span>
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t("labels.searchPlaceholder")}
              className="h-11 w-full rounded-xl border border-black/10 bg-white/80 pl-9 pr-3 text-sm transition focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/30"
            />
          </label>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="h-11 rounded-xl border border-black/10 bg-white/80 px-3 text-sm transition focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/30"
          >
            <option value="all">{t("labels.category")}: {t("labels.all")}</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            className="h-11 rounded-xl border border-black/10 bg-white/80 px-3 text-sm transition focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/30"
          >
            <option value="all">{t("labels.language")}: {t("labels.all")}</option>
            <option value="kg">KG</option>
            <option value="ru">RU</option>
            <option value="en">EN</option>
          </select>

          <input
            type="number"
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
            placeholder={`${t("labels.maxPrice")}...`}
            className="h-11 rounded-xl border border-black/10 bg-white/80 px-3 text-sm transition focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/30"
          />

          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="h-11 rounded-xl border border-black/10 bg-white/80 px-3 text-sm transition focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/30"
          >
            <option value="new">{t("labels.sort")}: {t("labels.newest")}</option>
            <option value="price-asc">{t("labels.priceAsc")}</option>
            <option value="price-desc">{t("labels.priceDesc")}</option>
            <option value="rating">{t("misc.rating")}</option>
          </select>
        </div>
      </div>

      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {chips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => removeChip(chip.key)}
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm transition hover:text-slate-900"
            >
              {chip.label}
              <X className="h-3 w-3" />
            </button>
          ))}
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm transition hover:text-slate-900"
          >
            {t("labels.resetFilters") || "Reset filters"}
          </button>
        </div>
      )}
    </div>
  );
};

export default CatalogFilters;
