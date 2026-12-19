import { useTranslation } from "react-i18next";
import { formatDate, formatPrice } from "../../utils/format";
import OrderStatusBadge from "./OrderStatusBadge";

const OrderCard = ({ order }) => {
  const { t } = useTranslation();

  return (
    <div className="rounded-2xl bg-[var(--color-surface)] p-4 shadow-lifted space-y-2">
      <div className="flex items-center justify-between">
        <p className="font-semibold">
          {t("labels.orderLabel")} #{order.id}
        </p>
        <OrderStatusBadge status={order.status} />
      </div>
      <p className="text-sm text-[var(--color-muted)]">
        {formatDate(order.createdAt)}
      </p>
      <p className="text-sm">
        {t("labels.items")}: {order.items?.length || 0}
      </p>
      <p className="text-sm font-semibold">{formatPrice(order.total)}</p>
    </div>
  );
};

export default OrderCard;
