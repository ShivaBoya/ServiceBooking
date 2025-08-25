// src/components/NewsCard.jsx
import { isBookmarked, toggleBookmark } from "../utils/localStorage";
import { useMemo, useState } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";

const fallback =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1200&auto=format&fit=crop";

const NewsCard = ({ article }) => {
  const { title, description, urlToImage, author, publishedAt, url, source } =
    article || {};
  const [booked, setBooked] = useState(() => isBookmarked(url));

  const date = useMemo(() => {
    try {
      return new Date(publishedAt).toLocaleString();
    } catch {
      return "";
    }
  }, [publishedAt]);

  const onBookmark = () => {
    toggleBookmark(article);
    setBooked((b) => !b);
  };

  return (
    <article className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow transition">
      <img
        src={urlToImage || fallback}
        alt={title || "News image"}
        className="w-full h-48 object-cover"
        loading="lazy"
      />
      <div className="p-4 flex flex-col gap-2">
        <h3 className="font-semibold text-lg leading-snug">
          {title || "Untitled"}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">
          {description || "No description available."}
        </p>

        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
          <span className="truncate">
            {author ? `By ${author}` : "Author unknown"}
            {source?.name ? ` • ${source.name}` : ""}
          </span>
          <time className="whitespace-nowrap">{date}</time>
        </div>

        <div className="flex items-center justify-between mt-2">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
          >
            Read full article
          </a>

          <button
            onClick={onBookmark}
            className="inline-flex items-center gap-1 text-xs rounded-xl px-2 py-1 border dark:border-gray-700 border-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
            title={booked ? "Remove bookmark" : "Save for later"}
          >
            {booked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
            {booked ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default NewsCard;
