// src/components/Loader.jsx
const Loader = () => (
  <div className="flex items-center justify-center py-10">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 dark:border-white"></div>
    <span className="ml-3 text-sm opacity-80">Loading news…</span>
  </div>
);
export default Loader;
