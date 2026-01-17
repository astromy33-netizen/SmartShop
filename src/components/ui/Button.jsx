const Button = ({ variant = "primary", className = "", ...props }) => {
  const styles =
    variant === "ghost"
      ? "border border-[var(--color-text)]/20 hover:border-[var(--color-accent)]"
      : "bg-[var(--color-accent)] text-white hover:opacity-90";
  return (
    <button
      className={`px-4 py-2 text-sm uppercase tracking-wide transition ${styles} ${className}`}
      {...props}
    />
  );
};

export default Button;
