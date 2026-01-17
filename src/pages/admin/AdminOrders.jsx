import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { fetchOrders, updateOrder } from "../../features/orders/ordersSlice";
import AdminOrdersTable from "../../components/admin/AdminOrdersTable";
import { pushToast } from "../../features/toast/toastSlice";

const AdminOrders = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const orders = useAppSelector((state) => state.orders.items);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const handleStatusChange = (id, status) => {
    dispatch(updateOrder({ id, payload: { status } }));
    dispatch(pushToast({ message: t("toast.orderUpdated") }));
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl">{t("adminLabels.orders")}</h1>
      <AdminOrdersTable orders={orders} onStatusChange={handleStatusChange} />
    </div>
  );
};

export default AdminOrders;
