import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchBooks } from "../features/books/booksSlice";
import SkeletonList from "../components/ui/SkeletonList";
import HeroBadges from "../components/HeroBadges";
import FeaturedListCard from "../components/FeaturedListCard";
import FeatureCards from "../components/FeatureCards";

const Home = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.books);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchBooks());
    }
  }, [dispatch, status]);

  const safeItems = Array.isArray(items) ? items : [];
  const featured = safeItems.slice(0, 4);

  return (
    <div className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.2),_transparent_50%),radial-gradient(circle_at_80%_30%,_rgba(249,115,22,0.18),_transparent_45%),linear-gradient(180deg,_#0b1220,_#0f172a)]">
      <section className="container-app py-16 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-6 text-white">
          <h1 className="font-display text-4xl lg:text-5xl">
            {t("hero.title")}
          </h1>
          <p className="text-lg text-white/70">{t("hero.subtitle")}</p>
          <HeroBadges />
          <div className="flex flex-wrap gap-3">
            <Link
              to="/catalog"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-[var(--color-accent)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow transition hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/60"
            >
              {t("home.primaryCta")}
            </Link>
            <button className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/40">
              {t("home.secondaryCta")}
            </button>
          </div>
        </div>
        <div className="grid gap-4">
          {status === "loading" && <SkeletonList count={2} />}
          {status === "succeeded" &&
            featured.map((book, index) => {
              const title =
                i18n.language === "kg"
                  ? book.titleKg
                  : i18n.language === "ru"
                  ? book.titleRu
                  : book.titleEn;
              return (
                <FeaturedListCard
                  key={book.id ?? `preview-${index}`}
                  book={book}
                  title={title}
                />
              );
            })}
        </div>
      </section>
      <section className="container-app pb-16">
        <FeatureCards />
      </section>
    </div>
  );
};

export default Home;
