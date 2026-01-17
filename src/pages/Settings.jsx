import { useTranslation } from "react-i18next";

const Settings = () => {
  const { t } = useTranslation();

  return (
    <section className="container-app py-10">
      <h1 className="font-display text-3xl">{t("profileMenu.settings")}</h1>
      <p className="text-sm text-[var(--color-muted)] mt-3">
        {t("misc.emptyState")}
      </p>
    </section>
  );
};

export default Settings;
