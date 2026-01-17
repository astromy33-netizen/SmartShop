const Select = ({ label, className = "", options = [], ...props }) => (
  <label className="flex flex-col gap-2 text-sm">
    {label && <span className="uppercase tracking-wide">{label}</span>}
    <select
      className={`rounded-lg border border-black/10 bg-[var(--color-surface)] px-3 py-2 ${className}`}
      {...props}
    >
    {options.map((option, index) => (
      <option key={option.value ?? `opt-${index}`} value={option.value}>
        {option.label}
      </option>
    ))}
    </select>
  </label>
);

export default Select;
