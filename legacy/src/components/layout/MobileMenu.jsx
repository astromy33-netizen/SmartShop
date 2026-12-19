import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { logout } from "../../features/auth/authSlice";
import ThemeToggle from "../ThemeToggle";
import LanguageToggle from "../LanguageToggle";

const MobileMenu = ({ open, onClose }) => {
  const { t } = useTranslation();
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();

  return (
    <div
      className={`lg:hidden transition-all duration-300 ${
        open ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
      } overflow-hidden bg-[var(--color-surface)] border-b border-black/10`}
    >
      <div className="container-app py-5 flex flex-col gap-4">
        <NavLink to="/" onClick={onClose}>
          {t("nav.home")}
        </NavLink>
        <NavLink to="/catalog" onClick={onClose}>
          {t("nav.catalog")}
        </NavLink>
        <NavLink to="/favorites" onClick={onClose}>
          {t("nav.favorites")}
        </NavLink>
        <NavLink to="/orders" onClick={onClose}>
          {t("nav.orders")}
        </NavLink>
        <NavLink to="/bookings" onClick={onClose}>
          {t("nav.bookings")}
        </NavLink>
        <NavLink to="/cart" onClick={onClose}>
          {t("nav.cart")}
        </NavLink>
        {user ? (
          <>
            <NavLink to="/profile" onClick={onClose}>
              {t("nav.profile")}
            </NavLink>
            {user.role === "admin" && (
              <NavLink to="/admin/dashboard" onClick={onClose}>
                {t("nav.admin")}
              </NavLink>
            )}
            <button
              className="text-left text-[var(--color-muted)]"
              onClick={() => {
                dispatch(logout());
                onClose();
              }}
            >
              {t("nav.exit")}
            </button>
          </>
        ) : (
          <NavLink to="/auth/login" onClick={onClose}>
            {t("nav.login")}
          </NavLink>
        )}
        <div className="flex items-center gap-4 pt-3">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
