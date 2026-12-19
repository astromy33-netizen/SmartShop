import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

const LANG_KEY = "lang";
const LANGS = ["kg", "ru", "en"];

const LanguageToggle = () => {
  const { i18n } = useTranslation();
  const [active, setActive] = useState("ru");

  useEffect(() => {
    const saved = localStorage.getItem(LANG_KEY);
    const next = LANGS.includes(saved) ? saved : i18n.language;
    setActive(next);
    i18n.changeLanguage(next);
    localStorage.setItem(LANG_KEY, next);
  }, [i18n]);

  const activeIndex = useMemo(
    () => LANGS.indexOf(active),
    [active]
  );

  const selectLang = (lang) => {
    setActive(lang);
    i18n.changeLanguage(lang);
    localStorage.setItem(LANG_KEY, lang);
  };

  return (
    <div
      role="tablist"
      aria-label="Language toggle"
      className="relative flex h-10 w-[144px] items-center rounded-full border border-black/10 bg-white/80 p-1 text-xs font-semibold uppercase tracking-[0.12em] shadow-md backdrop-blur"
    >
      <span
        className="absolute left-1 top-1 h-8 w-[44px] rounded-full border border-white/30 bg-[var(--color-accent)] shadow transition-all duration-300"
        style={{ transform: `translateX(${activeIndex * 44}px)` }}
      />
      {LANGS.map((lang) => (
        <button
          key={lang}
          type="button"
          role="tab"
          aria-pressed={active === lang}
          onClick={() => selectLang(lang)}
          className={`relative z-10 flex h-8 w-[44px] items-center justify-center rounded-full transition focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/70 ${
            active === lang
              ? "text-white"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  );
};

export default LanguageToggle;
