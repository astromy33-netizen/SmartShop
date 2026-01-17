const Modal = ({ open, title, onClose, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-lg rounded-2xl bg-[var(--color-surface)] p-6 shadow-lifted">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-xl">{title}</h3>
          <button onClick={onClose} className="text-sm uppercase tracking-wide">
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Modal;
