import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getOrderById, updateOrder } from "../api/orders";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const Payment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const pay = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const order = await getOrderById(id);
      if (!order?.id) {
        setError(t("labels.orderNotFound"));
        return;
      }
      await updateOrder(id, {
        ...order,
        status: "paid",
        paidAt: new Date().toISOString(),
      });
      navigate(`/success/${id}`);
    } catch (err) {
      setError(t("labels.paymentFailed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container-app py-12 flex justify-center">
      <form
        onSubmit={pay}
        className="w-full max-w-md rounded-2xl bg-[var(--color-surface)] p-6 shadow-lifted space-y-4"
      >
        <h1 className="font-display text-2xl">{t("labels.demoPayment")}</h1>
        <Input label={t("labels.cardNumber")} placeholder="4242 4242 4242 4242" />
        <div className="grid grid-cols-2 gap-3">
          <Input label={t("labels.expiry")} placeholder="12/26" />
          <Input label={t("labels.cvc")} placeholder="123" />
        </div>
        {error && <p className="text-sm text-[var(--color-accent)]">{error}</p>}
        <Button type="submit" disabled={loading}>
          {loading ? t("labels.processing") : t("labels.pay")}
        </Button>
        <Link to="/catalog" className="text-xs uppercase tracking-wide">
          {t("labels.backToCatalog")}
        </Link>
      </form>
    </section>
  );
};

export default Payment;
