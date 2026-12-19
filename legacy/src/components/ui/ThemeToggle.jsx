import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { toggleTheme } from "../../features/theme/themeSlice";

const ThemeToggle = () => {
  const { t } = useTranslation();
  const mode = useAppSelector((state) => state.theme.mode);
  const dispatch = useAppDispatch();

  return (
    <button
      className="text-xs uppercase tracking-wide"
      onClick={() => dispatch(toggleTheme())}
    >
      {t("misc.theme")}: {mode === "dark" ? t("misc.night") : t("misc.day")}
    </button>
  );
};

export default ThemeToggle;
