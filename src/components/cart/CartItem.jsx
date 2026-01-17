import { useTranslation } from "react-i18next";
import { formatPrice } from "../../utils/format";

const CartItem = ({ item, onRemove, onQty }) => {
  const { i18n } = useTranslation();
  const title =
    i18n.language === "kg"
      ? item.titleKg
      : i18n.language === "ru"
      ? item.titleRu
      : item.titleEn;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl bg-[var(--color-surface)] p-4 shadow-lifted">
      <img
        src={item.cover}
        alt={title}
        className="h-24 w-20 rounded-lg object-cover"
      />
      <div className="flex-1">
        <p className="font-semibold">{title}</p>
        <p className="text-sm text-[var(--color-muted)]">
          {formatPrice(item.price)}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button
          className="px-2 py-1 border border-black/10"
          onClick={() => onQty(item.id, item.qty - 1)}
        >
          -
        </button>
        <span>{item.qty}</span>
        <button
          className="px-2 py-1 border border-black/10"
          onClick={() => onQty(item.id, item.qty + 1)}
        >
          +
        </button>
      </div>
      <button
        className="text-xs uppercase tracking-wide"
        onClick={() => onRemove(item.id)}
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;
