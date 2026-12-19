const Pagination = ({ page, totalPages, onChange }) => {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center gap-2">
      <button
        className="px-3 py-2 text-xs uppercase tracking-wide border border-black/10"
        onClick={() => onChange(Math.max(page - 1, 1))}
        disabled={page === 1}
      >
        Prev
      </button>
      <span className="text-sm">
        {page} / {totalPages}
      </span>
      <button
        className="px-3 py-2 text-xs uppercase tracking-wide border border-black/10"
        onClick={() => onChange(Math.min(page + 1, totalPages))}
        disabled={page === totalPages}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
