import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

const AdminSidebar = () => {
  const { t } = useTranslation();

  const linkClass = ({ isActive }) =>
    `block px-4 py-2 rounded-lg ${
      isActive ? "bg-[var(--color-accent)] text-white" : "text-[var(--color-text)]"
    }`;

  return (
    <aside className="bg-[var(--color-surface)] border-r border-black/10 p-6 space-y-6">
      <div>
        <p className="text-xs uppercase tracking-wide text-[var(--color-muted)]">
          {t("admin.title")}
        </p>
        <h2 className="font-display text-2xl">SmartStore</h2>
      </div>
      <nav className="space-y-2">
        <NavLink to="/admin/dashboard" className={linkClass}>
          {t("admin.dashboard")}
        </NavLink>
        <NavLink to="/admin/books" className={linkClass}>
          {t("admin.books")}
        </NavLink>
        <NavLink to="/admin/orders" className={linkClass}>
          {t("admin.orders")}
        </NavLink>
        <NavLink to="/admin/users" className={linkClass}>
          {t("admin.users")}
        </NavLink>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
