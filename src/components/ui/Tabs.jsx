const Tabs = ({ tabs = [], active, onChange }) => (
  <div className="flex flex-wrap gap-2">
    {tabs.map((tab) => (
      <button
        key={tab.value}
        className={`px-3 py-2 text-xs uppercase tracking-wide border ${
          active === tab.value
            ? "border-[var(--color-accent)] text-[var(--color-accent)]"
            : "border-black/10"
        }`}
        onClick={() => onChange(tab.value)}
      >
        {tab.label}
      </button>
    ))}
  </div>
);

export default Tabs;
