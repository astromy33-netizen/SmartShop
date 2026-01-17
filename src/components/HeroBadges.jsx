import { useTranslation } from "react-i18next";

const HeroBadges = () => {
  const { t } = useTranslation();
  const badges = [
    `⭐ ${t("home.ratingBadge")}`,
    `📚 ${t("home.booksBadge")}`,
    `👥 ${t("home.studentsBadge")}`,
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {badges.map((label) => (
        <span
          key={label}
          className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold text-white/90 shadow-sm"
        >
          {label}
        </span>
      ))}
    </div>
  );
};

export default HeroBadges;
