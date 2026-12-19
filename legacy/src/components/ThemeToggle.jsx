import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";

const THEME_KEY = "theme";

const applyTheme = (mode) => {
  const root = document.documentElement;
  if (mode === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
};

const ThemeToggle = () => {
  const { t } = useTranslation();
  const [mode, setMode] = useState("dark");

  useEffect(() => {
    const saved = localStorage.getItem(THEME_KEY);
    const nextMode = saved === "light" ? "light" : "dark";
    setMode(nextMode);
    applyTheme(nextMode);
  }, []);

  const toggle = () => {
    const next = mode === "dark" ? "light" : "dark";
    setMode(next);
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-black/20 px-4 py-2.5 text-xs uppercase tracking-[0.18em] text-white shadow-md transition hover:bg-black/30 hover:shadow-lg active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/70 dark:bg-white/10 dark:hover:bg-white/20"
    >
      <span className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/10 shadow">
        {mode === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      </span>
      <span className="hidden sm:inline">
        {mode === "dark" ? t("misc.night") : t("misc.day")}
      </span>
      <span className="relative h-5 w-10 rounded-full border border-white/20 bg-white/10">
        <span
          className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-white shadow transition ${
            mode === "dark" ? "left-1" : "left-5"
          }`}
        />
      </span>
    </button>
  );
};

export default ThemeToggle;
