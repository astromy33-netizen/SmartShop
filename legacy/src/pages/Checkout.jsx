import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { clearCart } from "../features/cart/cartSlice";
import { pushToast } from "../features/toast/toastSlice";
import { createOrder } from "../api/orders";
import CheckoutForm from "../components/cart/CheckoutForm";
import CartSummary from "../components/cart/CartSummary";

const Checkout = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);
  const user = useAppSelector((state) => state.auth.user);
  const [paymentMethod, setPaymentMethod] = useState("card_demo");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleSubmit = async (form) => {
    setLoading(true);
    setError(null);
    try {
      const payload = {
        userId: user.id,
        items,
        total,
        status: paymentMethod === "card_demo" ? "pending" : "confirmed",
        paymentMethod,
        address: form.address,
        phone: form.phone,
        createdAt: new Date().toISOString(),
      };
      const order = await createOrder(payload);
      dispatch(clearCart());
      if (paymentMethod === "card_demo") {
        navigate(`/payment/${order.id}`);
      } else {
        dispatch(pushToast({ message: t("toast.orderConfirmed") }));
        navigate(`/success/${order.id}`);
      }
    } catch (err) {
      setError(t("labels.orderCreateFailed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container-app py-10 grid gap-6 lg:grid-cols-[2fr_1fr]">
      <div className="space-y-4">
        <h1 className="font-display text-3xl">{t("checkout.title")}</h1>
        <div className="rounded-2xl bg-[var(--color-surface)] p-6 shadow-lifted space-y-3">
          <p className="text-xs uppercase tracking-wide text-[var(--color-muted)]">
            {t("labels.paymentMethod")}
          </p>
          <label className="flex items-center gap-3 text-sm">
            <input
              type="radio"
              name="payment"
              value="card_demo"
              checked={paymentMethod === "card_demo"}
              onChange={(event) => setPaymentMethod(event.target.value)}
            />
            {t("labels.cardDemo")}
          </label>
          <label className="flex items-center gap-3 text-sm">
            <input
              type="radio"
              name="payment"
              value="cash_on_delivery"
              checked={paymentMethod === "cash_on_delivery"}
              onChange={(event) => setPaymentMethod(event.target.value)}
            />
            {t("labels.cashOnDelivery")}
          </label>
        </div>
        <CheckoutForm onSubmit={handleSubmit} />
        {loading && <p className="text-sm">{t("labels.creatingOrder")}</p>}
        {error && <p className="text-sm text-[var(--color-accent)]">{error}</p>}
      </div>
      <CartSummary items={items} />
    </section>
  );
};

export default Checkout;
