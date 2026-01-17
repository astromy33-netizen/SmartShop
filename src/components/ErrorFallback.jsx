import { useTranslation } from "react-i18next";

const ErrorFallback = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-ink text-sand flex items-center justify-center px-6">
      <div className="max-w-lg text-center space-y-4">
        <h1 className="text-3xl font-display">{t("labels.errorTitle")}</h1>
        <p className="text-sand/80">{t("labels.errorSubtitle")}</p>
      </div>
    </div>
  );
};

export default ErrorFallback;
