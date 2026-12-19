import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const NotFound = () => {
  const { t } = useTranslation();

  return (
    <section className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="font-display text-4xl">404</h1>
        <p className="text-sm text-[var(--color-muted)]">
          {t("pages.notFound")}
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center px-4 py-2 bg-[var(--color-accent)] text-white uppercase tracking-wide"
        >
          {t("pages.goHome")}
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
