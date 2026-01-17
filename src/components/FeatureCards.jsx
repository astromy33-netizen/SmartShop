import { BookOpen, MessageSquare, Truck } from "lucide-react";
import { useTranslation } from "react-i18next";

const FeatureCards = () => {
  const { t } = useTranslation();
  const items = [
    {
      icon: BookOpen,
      title: t("home.featured1"),
      text: t("home.featuredText"),
    },
    {
      icon: Truck,
      title: t("home.featured2"),
      text: t("home.featuredText"),
    },
    {
      icon: MessageSquare,
      title: t("home.featured3"),
      text: t("home.featuredText"),
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.title}
          className="group rounded-3xl border border-white/10 bg-white/10 p-6 text-white shadow-[0_18px_40px_rgba(15,23,42,0.2)] transition hover:bg-white/20"
        >
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10">
              <item.icon className="h-5 w-5 text-white" />
            </span>
            <h3 className="font-display text-xl">{item.title}</h3>
          </div>
          <p className="mt-4 text-sm text-white/70">{item.text}</p>
        </div>
      ))}
    </div>
  );
};

export default FeatureCards;
