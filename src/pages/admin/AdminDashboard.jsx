import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { fetchOrders } from "../../features/orders/ordersSlice";
import { fetchBooks } from "../../features/books/booksSlice";
import AdminStatCard from "../../components/admin/AdminStatCard";
import AdminChart from "../../components/admin/AdminChart";

const AdminDashboard = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const orders = useAppSelector((state) => state.orders.items);
  const books = useAppSelector((state) => state.books.items);

  useEffect(() => {
    dispatch(fetchOrders());
    dispatch(fetchBooks());
  }, [dispatch]);

  const revenue = orders.reduce((sum, order) => sum + Number(order.total || 0), 0);
  const chartData = orders.slice(0, 6).map((order, index) => ({
    label: `#${orders.length - index}`,
    value: Number(order.total || 0),
  }));

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl">{t("adminLabels.dashboard")}</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <AdminStatCard
          title={t("admin.books")}
          value={books.length}
          subtitle={t("labels.catalogSize")}
        />
        <AdminStatCard
          title={t("admin.orders")}
          value={orders.length}
          subtitle={t("labels.totalOrders")}
        />
        <AdminStatCard
          title={t("labels.revenue")}
          value={`$${revenue}`}
          subtitle={t("labels.mockTotals")}
        />
      </div>
      <AdminChart data={chartData} />
    </div>
  );
};

export default AdminDashboard;
