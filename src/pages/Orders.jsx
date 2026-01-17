import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchOrders } from "../features/orders/ordersSlice";
import OrderCard from "../components/orders/OrderCard";
import EmptyState from "../components/ui/EmptyState";

const Orders = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const orders = useAppSelector((state) => state.orders.items);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const userOrders = orders.filter((order) => order.userId === user.id);

  if (!userOrders.length) {
    return (
      <section className="container-app py-10">
        <EmptyState title={t("misc.emptyState")} subtitle={t("pages.orders")} />
      </section>
    );
  }

  return (
    <section className="container-app py-10 space-y-6">
      <h1 className="font-display text-3xl">{t("pages.orders")}</h1>
      <div className="grid gap-4">
        {userOrders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </section>
  );
};

export default Orders;
