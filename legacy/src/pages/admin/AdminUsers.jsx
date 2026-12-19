import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { apiFor } from "../../services/api";
import AdminUsersTable from "../../components/admin/AdminUsersTable";

const AdminUsers = () => {
  const { t } = useTranslation();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const loadUsers = async () => {
      const { data } = await apiFor("users").get("/");
      setUsers(data);
    };
    loadUsers();
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl">{t("adminLabels.users")}</h1>
      <AdminUsersTable users={users} />
    </div>
  );
};

export default AdminUsers;
