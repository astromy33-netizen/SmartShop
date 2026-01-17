import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchBooks } from "../features/books/booksSlice";
import BookGrid from "../components/book/BookGrid";
import CatalogFilters from "../components/CatalogFilters";
import Pagination from "../components/ui/Pagination";
import SkeletonList from "../components/ui/SkeletonList";
import EmptyState from "../components/ui/EmptyState";

const PAGE_SIZE = 9;

const Catalog = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.books);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    category: "all",
    language: "all",
    maxPrice: "",
  });
  const [sort, setSort] = useState("new");
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchBooks());
    }
  }, [dispatch, status]);

  const categories = useMemo(
    () => Array.from(new Set(items.map((book) => book.category))),
    [items]
  );

  const filtered = useMemo(() => {
    const byTitle = items.filter((book) => {
      const title =
        i18n.language === "kg"
          ? book.titleKg
          : i18n.language === "ru"
          ? book.titleRu
          : book.titleEn;
      return title.toLowerCase().includes(search.toLowerCase());
    });

    const byCategory =
      filters.category === "all"
        ? byTitle
        : byTitle.filter((book) => book.category === filters.category);

    const byLanguage =
      filters.language === "all"
        ? byCategory
        : byCategory.filter((book) => book.language === filters.language);

    const max = Number(filters.maxPrice);
    const byPrice = max
      ? byLanguage.filter((book) => Number(book.price) <= max)
      : byLanguage;

    const sorted = [...byPrice].sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "rating") return b.ratingAvg - a.ratingAvg;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    return sorted;
  }, [items, search, filters, sort, i18n.language]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [search, filters, sort]);

  return (
    <section className="container-app py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-3xl">{t("catalog.title")}</h1>
      </div>
      <CatalogFilters
        search={search}
        setSearch={setSearch}
        category={filters.category}
        setCategory={(value) => setFilters({ ...filters, category: value })}
        language={filters.language}
        setLanguage={(value) => setFilters({ ...filters, language: value })}
        maxPrice={filters.maxPrice}
        setMaxPrice={(value) => setFilters({ ...filters, maxPrice: value })}
        sort={sort}
        setSort={setSort}
        categories={categories}
        onResetFilters={() => {
          setSearch("");
          setFilters({ category: "all", language: "all", maxPrice: "" });
          setSort("new");
        }}
      />
      {status === "loading" && <SkeletonList count={6} />}
      {status === "succeeded" && !pageItems.length && (
        <EmptyState title={t("catalog.empty")} subtitle={t("misc.emptyState")} />
      )}
      {status === "succeeded" && pageItems.length > 0 && (
        <>
          <div className="mt-6">
            <BookGrid books={pageItems} />
          </div>
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}
    </section>
  );
};

export default Catalog;
