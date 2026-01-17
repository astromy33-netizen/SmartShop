import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Breadcrumbs = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const crumbs = location.pathname.split("/").filter(Boolean);

  if (!crumbs.length) return null;

  const labelMap = {
    catalog: t("nav.catalog"),
    cart: t("nav.cart"),
    favorites: t("nav.favorites"),
    orders: t("nav.orders"),
    bookings: t("nav.bookings"),
    profile: t("nav.profile"),
    admin: t("nav.admin"),
    dashboard: t("admin.dashboard"),
    books: t("admin.books"),
    users: t("admin.users"),
    checkout: t("checkout.title"),
    auth: t("nav.login"),
    login: t("pages.login"),
    register: t("pages.register"),
    book: t("labels.book"),
    payment: t("labels.demoPayment"),
    success: t("labels.orderPaid"),
    settings: t("profileMenu.settings"),
  };

  return (
    <div className="text-xs uppercase tracking-wide text-[var(--color-muted)]">
      <Link to="/">{t("nav.home")}</Link>
      {crumbs.map((crumb, index) => {
        const path = `/${crumbs.slice(0, index + 1).join("/")}`;
        const label = labelMap[crumb] || crumb;
        return (
          <span key={path}>
            {" / "}
            <Link to={path}>{label}</Link>
          </span>
        );
      })}
    </div>
  );
};

export default Breadcrumbs;
