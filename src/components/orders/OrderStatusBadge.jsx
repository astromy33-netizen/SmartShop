import { useTranslation } from "react-i18next";

const OrderStatusBadge = ({ status }) => {
  const { t } = useTranslation();
  const styles =
    status === "completed"
      ? "bg-green-600"
      : status === "processing"
      ? "bg-amber-500"
      : status === "paid"
      ? "bg-emerald-600"
      : status === "confirmed"
      ? "bg-sky-600"
      : status === "pending"
      ? "bg-amber-600"
      : "bg-slate-600";
  const label =
    status === "completed"
      ? t("labels.statusCompleted")
      : status === "processing"
      ? t("labels.statusProcessing")
      : status === "paid"
      ? t("labels.statusPaid")
      : status === "confirmed"
      ? t("labels.statusConfirmed")
      : status === "pending"
      ? t("labels.statusPending")
      : t("labels.statusCancelled");
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs uppercase text-white ${styles}`}
    >
      {label}
    </span>
  );
};

export default OrderStatusBadge;
