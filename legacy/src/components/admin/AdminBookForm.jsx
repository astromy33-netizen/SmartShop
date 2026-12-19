import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";

const emptyForm = {
  titleKg: "",
  titleRu: "",
  titleEn: "",
  descriptionKg: "",
  descriptionRu: "",
  descriptionEn: "",
  author: "",
  price: "",
  cover: "",
  category: "",
  pages: "",
  language: "en",
  ratingAvg: 4,
  publishedYear: "",
};

const AdminBookForm = ({ selected, onSubmit }) => {
  const { t } = useTranslation();
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (selected) {
      setForm({ ...selected });
    }
  }, [selected]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const submit = (event) => {
    event.preventDefault();
    onSubmit(form);
    setForm(emptyForm);
  };

  return (
    <form
      className="grid gap-4 rounded-2xl bg-[var(--color-surface)] p-6 shadow-lifted"
      onSubmit={submit}
    >
      <div className="grid gap-4 md:grid-cols-3">
        <Input
          label={t("labels.titleKg")}
          value={form.titleKg}
          onChange={(event) => updateField("titleKg", event.target.value)}
        />
        <Input
          label={t("labels.titleRu")}
          value={form.titleRu}
          onChange={(event) => updateField("titleRu", event.target.value)}
        />
        <Input
          label={t("labels.titleEn")}
          value={form.titleEn}
          onChange={(event) => updateField("titleEn", event.target.value)}
        />
      </div>
      <Input
        label={t("labels.author")}
        value={form.author}
        onChange={(event) => updateField("author", event.target.value)}
      />
      <div className="grid gap-4 md:grid-cols-3">
        <Input
          label={t("labels.price")}
          type="number"
          value={form.price}
          onChange={(event) => updateField("price", event.target.value)}
        />
        <Input
          label={t("labels.pages")}
          type="number"
          value={form.pages}
          onChange={(event) => updateField("pages", event.target.value)}
        />
        <Input
          label={t("labels.year")}
          type="number"
          value={form.publishedYear}
          onChange={(event) => updateField("publishedYear", event.target.value)}
        />
      </div>
      <Input
        label={t("labels.cover")}
        value={form.cover}
        onChange={(event) => updateField("cover", event.target.value)}
      />
      <Input
        label={t("labels.category")}
        value={form.category}
        onChange={(event) => updateField("category", event.target.value)}
      />
      <Input
        label={t("labels.language")}
        value={form.language}
        onChange={(event) => updateField("language", event.target.value)}
      />
      <Textarea
        label={t("labels.descriptionKg")}
        value={form.descriptionKg}
        onChange={(event) => updateField("descriptionKg", event.target.value)}
      />
      <Textarea
        label={t("labels.descriptionRu")}
        value={form.descriptionRu}
        onChange={(event) => updateField("descriptionRu", event.target.value)}
      />
      <Textarea
        label={t("labels.descriptionEn")}
        value={form.descriptionEn}
        onChange={(event) => updateField("descriptionEn", event.target.value)}
      />
      <Button type="submit">
        {selected ? t("labels.update") : t("labels.create")}
      </Button>
    </form>
  );
};

export default AdminBookForm;
