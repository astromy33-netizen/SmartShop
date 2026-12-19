import { useTranslation } from "react-i18next";

const AdminOrdersTable = ({ orders, onStatusChange }) => {
  const { t } = useTranslation();

  return (
    <div className="overflow-x-auto rounded-2xl bg-[var(--color-surface)] shadow-lifted">
      <table className="min-w-full text-sm">
        <thead className="text-left uppercase tracking-wide text-xs text-[var(--color-muted)]">
          <tr>
            <th className="px-4 py-3">{t("labels.order")}</th>
            <th className="px-4 py-3">{t("labels.user")}</th>
            <th className="px-4 py-3">{t("labels.total")}</th>
            <th className="px-4 py-3">{t("labels.status")}</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-t border-black/5">
              <td className="px-4 py-3">#{order.id}</td>
              <td className="px-4 py-3">{order.userId}</td>
              <td className="px-4 py-3">{order.total}</td>
              <td className="px-4 py-3">
                <select
                  className="border border-black/10 rounded-lg px-2 py-1"
                  value={order.status}
                  onChange={(event) =>
                    onStatusChange(order.id, event.target.value)
                  }
                >
                  <option value="processing">{t("labels.statusProcessing")}</option>
                  <option value="completed">{t("labels.statusCompleted")}</option>
                  <option value="cancelled">{t("labels.statusCancelled")}</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminOrdersTable;
