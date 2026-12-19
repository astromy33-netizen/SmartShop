import { useTranslation } from "react-i18next";
import { formatPrice } from "../../utils/format";

const CartSummary = ({ items }) => {
  const { t } = useTranslation();
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="rounded-2xl bg-[var(--color-surface)] p-6 shadow-lifted space-y-2">
      <h3 className="font-display text-xl">{t("labels.summary")}</h3>
      <p className="text-sm text-[var(--color-muted)]">
        {t("labels.items")}: {items.length}
      </p>
      <p className="text-lg font-semibold">{formatPrice(total)}</p>
    </div>
  );
};

export default CartSummary;
