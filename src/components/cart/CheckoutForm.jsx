import { useState } from "react";
import { useTranslation } from "react-i18next";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";

const CheckoutForm = ({ onSubmit }) => {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    address: "",
    phone: "",
    note: "",
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <form
      className="space-y-4 rounded-2xl bg-[var(--color-surface)] p-6 shadow-lifted"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(form);
      }}
    >
      <Input
        label={t("labels.address")}
        value={form.address}
        onChange={(event) => handleChange("address", event.target.value)}
      />
      <Input
        label={t("labels.phone")}
        value={form.phone}
        onChange={(event) => handleChange("phone", event.target.value)}
      />
      <Textarea
        label={t("labels.notes")}
        value={form.note}
        onChange={(event) => handleChange("note", event.target.value)}
        rows={3}
      />
      <Button type="submit">{t("labels.confirm")}</Button>
    </form>
  );
};

export default CheckoutForm;
