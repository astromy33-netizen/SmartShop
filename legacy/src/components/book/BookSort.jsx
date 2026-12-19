import { useTranslation } from "react-i18next";
import Select from "../ui/Select";

const BookSort = ({ value, onChange }) => {
  const { t } = useTranslation();
  return (
    <Select
      label={t("labels.sort")}
      value={value}
      options={[
        { value: "new", label: t("labels.newest") },
        { value: "price-asc", label: t("labels.priceAsc") },
        { value: "price-desc", label: t("labels.priceDesc") },
        { value: "rating", label: t("misc.rating") },
      ]}
      onChange={(event) => onChange(event.target.value)}
    />
  );
};

export default BookSort;
