// src/components/SortOptions.jsx
// Only applies to "everything" searches per NewsAPI docs
const SortOptions = ({ value = "publishedAt", onChange, disabled }) => {
  return (
    <select
      className="rounded-xl border dark:border-gray-700 border-gray-300 bg-white dark:bg-gray-800 px-3 py-2 text-sm disabled:opacity-60"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      aria-label="Sort results"
      title={disabled ? "Sorting available for search results only" : "Sort by"}
    >
      <option value="publishedAt">Published date</option>
      <option value="relevancy">Relevancy</option>
      <option value="popularity">Popularity</option>
    </select>
  );
};

export default SortOptions;
