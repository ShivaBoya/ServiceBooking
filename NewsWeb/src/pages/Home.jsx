// src/pages/Home.jsx
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import NewsCard from "../components/NewsCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import useNews from "../hooks/useNews";

const Home = () => {
  const [category, setCategory] = useState("general");
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("us");
  const [sortBy, setSortBy] = useState("publishedAt");

  const { articles, loading, error, sentinelRef, hasMore, totalResults, loadMore } =
    useNews({ query, category, country, sortBy, pageSize: 12 });

  // When category/country changes, clear search box UX-only (hook resets internally)
  useEffect(() => {
    if (!query) return;
    // keep query when user is explicitly searching; no auto-clear
  }, [category, country]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-gray-100">
      <Navbar
        category={category}
        setCategory={setCategory}
        query={query}
        setQuery={setQuery}
        country={country}
        setCountry={setCountry}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      <main className="max-w-6xl mx-auto px-3 sm:px-4 py-6">
        <div className="flex items-end justify-between gap-3 mb-4">
          <h2 className="text-lg sm:text-xl font-semibold">
            {query
              ? `Search: “${query}”`
              : `Top headlines in ${country.toUpperCase()} • ${category}`}
          </h2>
          <span className="text-xs opacity-70">
            {totalResults ? `${totalResults.toLocaleString()} results` : ""}
          </span>
        </div>

        {error && <ErrorMessage message={error} />}

        {!error && (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {articles.map((a, i) => (
              <NewsCard key={`${a.url}-${i}`} article={a} />
            ))}
          </section>
        )}

        {loading && <Loader />}

        {/* Load more fallback button */}
        {!loading && hasMore && articles.length > 0 && (
          <div className="flex justify-center mt-6">
            <button
              onClick={loadMore}
              className="rounded-xl px-4 py-2 border dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-900"
            >
              Load more
            </button>
          </div>
        )}

        {/* Infinite scroll sentinel */}
        <div ref={sentinelRef} className="h-1" />
      </main>
    </div>
  );
};

export default Home;
