import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { removeToast } from "../../features/toast/toastSlice";

const ToastContainer = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.toast.items);

  useEffect(() => {
    if (!items.length) return undefined;
    const timer = setTimeout(() => {
      dispatch(removeToast(items[0].id));
    }, 3000);
    return () => clearTimeout(timer);
  }, [items, dispatch]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {items.map((toast) => (
        <div
          key={toast.id}
          className="rounded-xl bg-[var(--color-surface)] px-4 py-3 shadow-lifted"
        >
          <p className="text-sm">{toast.message}</p>
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
