import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-[var(--color-surface)] border-t border-black/10 py-10">
      <div className="container-app grid gap-6 md:grid-cols-3 text-sm">
        <div>
          <h3 className="font-display text-lg">SmartStore</h3>
          <p className="text-[var(--color-muted)]">{t("footer.tagline")}</p>
        </div>
        <div>
          <p className="uppercase tracking-wide text-xs text-[var(--color-muted)]">
            {t("footer.contact")}
          </p>
          <p>support@smartstore.dev</p>
          <p>+996 700 000 000</p>
        </div>
        <div>
          <p className="uppercase tracking-wide text-xs text-[var(--color-muted)]">
            {t("footer.location")}
          </p>
          <p>{t("footer.city")}</p>
          <p>© 2024 SmartStore</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
