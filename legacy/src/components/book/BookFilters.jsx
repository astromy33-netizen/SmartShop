import { useTranslation } from "react-i18next";
import Select from "../ui/Select";
import Input from "../ui/Input";

const BookFilters = ({ filters, onChange, categories }) => {
  const { t } = useTranslation();

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Select
        label={t("labels.category")}
        value={filters.category}
        options={[
          { value: "all", label: t("labels.all") },
          ...categories.map((category) => ({
            value: category,
            label: category,
          })),
        ]}
        onChange={(event) =>
          onChange({ ...filters, category: event.target.value })
        }
      />
      <Select
        label={t("labels.language")}
        value={filters.language}
        options={[
          { value: "all", label: t("labels.all") },
          { value: "kg", label: "KG" },
          { value: "ru", label: "RU" },
          { value: "en", label: "EN" },
        ]}
        onChange={(event) =>
          onChange({ ...filters, language: event.target.value })
        }
      />
      <Input
        label={t("labels.maxPrice")}
        type="number"
        value={filters.maxPrice}
        onChange={(event) =>
          onChange({ ...filters, maxPrice: event.target.value })
        }
      />
    </div>
  );
};

export default BookFilters;
