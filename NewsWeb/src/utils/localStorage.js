// src/utils/localStorage.js
const KEY = "bookmarkedArticles_v1";

const read = () => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const write = (arr) => {
  localStorage.setItem(KEY, JSON.stringify(arr));
};

export const getBookmarks = () => read();

export const isBookmarked = (url) => {
  const items = read();
  return items.some((a) => a?.url === url);
};

export const addBookmark = (article) => {
  const items = read();
  if (!items.some((a) => a?.url === article?.url)) {
    items.push(article);
    write(items);
  }
  return items;
};

export const removeBookmark = (url) => {
  const items = read().filter((a) => a?.url !== url);
  write(items);
  return items;
};

export const toggleBookmark = (article) => {
  if (isBookmarked(article?.url)) return removeBookmark(article?.url);
  return addBookmark(article);
};
