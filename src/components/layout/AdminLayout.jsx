import { Outlet } from "react-router-dom";
import AdminSidebar from "../admin/AdminSidebar";

const AdminLayout = () => (
  <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
    <div className="grid lg:grid-cols-[260px_1fr] min-h-screen">
      <AdminSidebar />
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  </div>
);

export default AdminLayout;
