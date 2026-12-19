const Input = ({ label, className = "", ...props }) => (
  <label className="flex flex-col gap-2 text-sm">
    {label && <span className="uppercase tracking-wide">{label}</span>}
    <input
      className={`rounded-lg border border-black/10 bg-[var(--color-surface)] px-3 py-2 ${className}`}
      {...props}
    />
  </label>
);

export default Input;
