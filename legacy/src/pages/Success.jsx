import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getOrderById } from "../api/orders";
import { formatPrice } from "../utils/format";

const Success = () => {
  const { id } = useParams();
  const { t } = useTranslation();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getOrderById(id);
        if (!data?.id) {
          setError(t("labels.orderNotFound"));
        } else {
          setOrder(data);
        }
      } catch (err) {
        setError(t("labels.orderNotFound"));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <section className="container-app py-12">
        <p className="text-sm">{t("labels.loading")}</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="container-app py-12 space-y-4">
        <h1 className="font-display text-2xl">{t("labels.orderNotFound")}</h1>
        <Link to="/catalog" className="text-xs uppercase tracking-wide">
          {t("labels.backToCatalog")}
        </Link>
      </section>
    );
  }

  return (
    <section className="container-app py-12 space-y-4">
      <h1 className="font-display text-3xl">{t("labels.orderPaid")}</h1>
      {(() => {
        const statusLabel =
          order.status === "completed"
            ? t("labels.statusCompleted")
            : order.status === "processing"
            ? t("labels.statusProcessing")
            : order.status === "paid"
            ? t("labels.statusPaid")
            : order.status === "confirmed"
            ? t("labels.statusConfirmed")
            : order.status === "pending"
            ? t("labels.statusPending")
            : order.status === "cancelled"
            ? t("labels.statusCancelled")
            : order.status;
        return (
          <div className="rounded-2xl bg-[var(--color-surface)] p-6 shadow-lifted space-y-2">
            <p className="text-sm">
              {t("labels.orderLabel")} #{order.id}
            </p>
            <p className="text-sm">
              {t("labels.totalLabel")}: {formatPrice(order.total)}
            </p>
            <p className="text-sm">
              {t("labels.statusLabel")}: {statusLabel}
            </p>
          </div>
        );
      })()}
      <Link to="/catalog" className="text-xs uppercase tracking-wide">
        {t("labels.continueShopping")}
      </Link>
    </section>
  );
};

export default Success;
