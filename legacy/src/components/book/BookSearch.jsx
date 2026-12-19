import { useTranslation } from "react-i18next";
import Input from "../ui/Input";

const BookSearch = ({ value, onChange }) => {
  const { t } = useTranslation();
  return (
    <Input
      label={t("labels.search")}
      placeholder={t("labels.searchPlaceholder")}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
};

export default BookSearch;
