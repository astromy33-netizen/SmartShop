import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { updateProfile } from "../features/auth/authSlice";
import { pushToast } from "../features/toast/toastSlice";
import { apiFor } from "../services/api";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const Profile = () => {
  const { t } = useTranslation();
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  const [form, setForm] = useState({
    name: user?.name || "",
    avatar: user?.avatar || "",
  });

  const submit = async (event) => {
    event.preventDefault();
    await apiFor("users").put(`/${user.id}`, { ...user, ...form });
    dispatch(updateProfile(form));
    dispatch(pushToast({ message: t("toast.profileUpdated") }));
  };

  return (
    <section className="container-app py-10 flex justify-center">
      <form
        onSubmit={submit}
        className="w-full max-w-md rounded-2xl bg-[var(--color-surface)] p-6 shadow-lifted space-y-4"
      >
        <h1 className="font-display text-2xl">{t("pages.profile")}</h1>
        <Input
          label={t("auth.name")}
          value={form.name}
          onChange={(event) =>
            setForm((prev) => ({ ...prev, name: event.target.value }))
          }
        />
        <Input
          label={t("auth.avatar")}
          value={form.avatar}
          onChange={(event) =>
            setForm((prev) => ({ ...prev, avatar: event.target.value }))
          }
        />
        <Button type="submit">{t("labels.profileSave")}</Button>
      </form>
    </section>
  );
};

export default Profile;
