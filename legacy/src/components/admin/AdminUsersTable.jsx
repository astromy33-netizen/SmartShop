import { useTranslation } from "react-i18next";

const AdminUsersTable = ({ users }) => {
  const { t } = useTranslation();

  return (
    <div className="overflow-x-auto rounded-2xl bg-[var(--color-surface)] shadow-lifted">
      <table className="min-w-full text-sm">
        <thead className="text-left uppercase tracking-wide text-xs text-[var(--color-muted)]">
          <tr>
            <th className="px-4 py-3">{t("auth.name")}</th>
            <th className="px-4 py-3">{t("auth.email")}</th>
            <th className="px-4 py-3">{t("labels.role")}</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="border-t border-black/5">
              <td className="px-4 py-3">{user.name}</td>
              <td className="px-4 py-3">{user.email}</td>
              <td className="px-4 py-3">{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminUsersTable;
