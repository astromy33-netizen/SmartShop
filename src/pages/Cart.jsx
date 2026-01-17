import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { removeFromCart, updateQty } from "../features/cart/cartSlice";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";
import EmptyState from "../components/ui/EmptyState";

const Cart = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);

  if (!items.length) {
    return (
      <section className="container-app py-10">
        <EmptyState title={t("cart.empty")} subtitle={t("misc.emptyState")} />
      </section>
    );
  }

  return (
    <section className="container-app py-10 grid gap-6 lg:grid-cols-[2fr_1fr]">
      <div className="space-y-4">
        <h1 className="font-display text-3xl">{t("cart.title")}</h1>
        {items.map((item, index) => (
          <CartItem
            key={item.id ?? `cart-${index}`}
            item={item}
            onRemove={(id) => dispatch(removeFromCart(id))}
            onQty={(id, qty) => dispatch(updateQty({ id, qty }))}
          />
        ))}
      </div>
      <div className="space-y-4">
        <CartSummary items={items} />
        <Link
          to="/checkout"
          className="block text-center uppercase tracking-wide bg-[var(--color-accent)] text-white py-3"
        >
          {t("checkout.place")}
        </Link>
      </div>
    </section>
  );
};

export default Cart;
