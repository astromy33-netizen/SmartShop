import { useState } from "react";
import { useTranslation } from "react-i18next";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";

const BookingForm = ({ onSubmit }) => {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    dateTime: "",
    notes: "",
  });

  const updateField = (field, value) => {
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
        label={t("labels.dateTime")}
        type="datetime-local"
        value={form.dateTime}
        onChange={(event) => updateField("dateTime", event.target.value)}
      />
      <Textarea
        label={t("labels.notes")}
        value={form.notes}
        onChange={(event) => updateField("notes", event.target.value)}
        rows={3}
      />
      <Button type="submit">{t("labels.bookNow")}</Button>
    </form>
  );
};

export default BookingForm;
