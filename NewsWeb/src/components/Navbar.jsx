// src/components/Navbar.jsx
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import CountrySelector from "./CountrySelector";
import SortOptions from "./SortOptions";

const CATEGORIES = [
  "general",
  "business",
  "entertainment",
  "health",
  "science",
  "sports",
  "technology",
];

const Navbar = ({
  category,
  setCategory,
  query,
  setQuery,
  country,
  setCountry,
  sortBy,
  setSortBy,
}) => {
  const [localQuery, setLocalQuery] = useState(query || "");

  const submit = (e) => {
    e.preventDefault();
    setQuery(localQuery);
  };

  const isSearchActive = !!(query && query.trim());

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/80 dark:bg-gray-950/70 border-b dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 py-3 flex flex-wrap gap-3 items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <span className="text-xl font-extrabold tracking-tight">
            News<span className="text-blue-600">Now</span>
          </span>
          <ThemeToggle />
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <CountrySelector value={country} onChange={setCountry} />
          <SortOptions
            value={sortBy}
            onChange={setSortBy}
            disabled={!isSearchActive}
          />
        </div>

        {/* Search */}
        <form onSubmit={submit} className="flex-1 min-w-[240px]">
          <div className="flex gap-2">
            <input
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="Search news (e.g. Olympics, AI, markets)"
              className="flex-1 rounded-xl border dark:border-gray-700 border-gray-300 bg-white dark:bg-gray-900 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="rounded-xl px-4 py-2 bg-blue-600 text-white text-sm font-medium hover:brightness-110"
            >
              Search
            </button>
          </div>
        </form>

        {/* Categories */}
        <nav className="w-full">
          <ul className="flex gap-2 overflow-x-auto no-scrollbar py-1">
            {CATEGORIES.map((c) => {
              const active = c === category;
              return (
                <li key={c}>
                  <button
                    onClick={() => setCategory(c)}
                    className={`capitalize rounded-full px-3 py-1 text-sm border dark:border-gray-700 ${
                      active
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                  >
                    {c}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
