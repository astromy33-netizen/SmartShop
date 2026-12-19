import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAppSelector } from "../../app/hooks";
import ThemeToggle from "../ThemeToggle";
import LanguageToggle from "../LanguageToggle";
import MobileMenu from "./MobileMenu";
import ProfileMenu from "../ProfileMenu";
import CartButton from "../CartButton";

const navLinkClass = ({ isActive }) =>
  `px-3 py-2 text-[13px] uppercase tracking-[0.18em] transition ${
    isActive
      ? "text-[var(--color-accent)]"
      : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
  }`;

const Navbar = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const cartCount = useAppSelector((state) => state.cart.items.length);
  return (
    <header className="sticky top-0 z-40 bg-[var(--color-bg)]/80 backdrop-blur-xl border-b border-black/5">
      <div className="container-app flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3">
          <span className="h-10 w-10 overflow-hidden rounded-2xl bg-white/80 shadow">
            <img
              src="/assets/logo.png"
              alt="SmartStore"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="font-display text-2xl tracking-tight">SmartStore</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-1">
          <NavLink to="/" className={navLinkClass}>
            {t("nav.home")}
          </NavLink>
          <NavLink to="/catalog" className={navLinkClass}>
            {t("nav.catalog")}
          </NavLink>
          <NavLink to="/favorites" className={navLinkClass}>
            {t("nav.favorites")}
          </NavLink>
          <NavLink to="/orders" className={navLinkClass}>
            {t("nav.orders")}
          </NavLink>
          <NavLink to="/bookings" className={navLinkClass}>
            {t("nav.bookings")}
          </NavLink>
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <LanguageToggle />
          <ThemeToggle />
          <CartButton count={cartCount} />
          <ProfileMenu />
        </div>
        <button
          className="lg:hidden inline-flex items-center gap-2 rounded-full border border-black/10 bg-[var(--color-surface)] px-4 py-2 text-xs uppercase tracking-[0.18em] transition hover:border-[var(--color-accent)]"
          onClick={() => setOpen((prev) => !prev)}
        >
          {t("nav.menu")}
        </button>
      </div>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
};

export default Navbar;
