// src/hooks/useNews.js
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getTopHeadlines, searchEverything } from "../api/newsApi";

// Debounce helper
const useDebouncedValue = (value, delay = 500) => {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
};

export default function useNews({
  query = "",
  category = "general",
  country = "us",
  sortBy = "publishedAt",
  pageSize = 12,
}) {
  const debouncedQuery = useDebouncedValue(query, 500);

  const [articles, setArticles] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(true);

  const paramsKey = useMemo(
    () => JSON.stringify({ debouncedQuery, category, country, sortBy }),
    [debouncedQuery, category, country, sortBy]
  );

  // Reset when filters/search change
  useEffect(() => {
    setArticles([]);
    setTotalResults(0);
    setPage(1);
    setHasMore(true);
    setError("");
  }, [paramsKey]);

  const fetchPage = useCallback(
    async (nextPage) => {
      setLoading(true);
      setError("");
      try {
        const isSearch = !!debouncedQuery?.trim();
        const data = isSearch
          ? await searchEverything({
              q: debouncedQuery,
              sortBy,
              page: nextPage,
              pageSize,
            })
          : await getTopHeadlines({
              country,
              category,
              page: nextPage,
              pageSize,
            });

        const newArticles = data?.articles ?? [];
        setArticles((prev) =>
          nextPage === 1 ? newArticles : [...prev, ...newArticles]
        );
        setTotalResults(data?.totalResults || 0);
        setHasMore(newArticles.length === pageSize);
      } catch (e) {
        setError(
          e?.response?.data?.message ||
            "Failed to load news. Please try again."
        );
        setHasMore(false);
      } finally {
        setLoading(false);
      }
    },
    [debouncedQuery, sortBy, country, category, pageSize]
  );

  // initial + on params change
  useEffect(() => {
    fetchPage(1);
  }, [fetchPage, paramsKey]);

  const loadMore = useCallback(() => {
    if (loading || !hasMore) return;
    const next = page + 1;
    setPage(next);
    fetchPage(next);
  }, [page, fetchPage, loading, hasMore]);

  // Intersection Observer for infinite scroll
  const sentinelRef = useRef(null);
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting) loadMore();
      },
      { rootMargin: "600px" }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [loadMore]);

  return {
    articles,
    totalResults,
    loading,
    error,
    hasMore,
    loadMore,
    sentinelRef,
  };
}
