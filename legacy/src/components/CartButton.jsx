import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useTranslation } from "react-i18next";

const CartButton = ({ count = 0, to = "/cart", onClick }) => {
  const { t } = useTranslation();

  return (
    <Link
      to={to}
      onClick={onClick}
      className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-black/20 px-4 py-2.5 text-xs uppercase tracking-[0.18em] text-white shadow-md transition hover:bg-black/30 hover:shadow-lg active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/70 dark:bg-white/10 dark:hover:bg-white/20"
    >
      <span className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/10 shadow">
        <ShoppingCart className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">{t("nav.cart")}</span>
      {count > 0 && (
        <span className="grid h-6 w-6 place-items-center rounded-full border border-white/20 bg-white/15 text-[10px] font-semibold shadow">
          {count}
        </span>
      )}
    </Link>
  );
};

export default CartButton;
