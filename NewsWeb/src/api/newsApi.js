import axios from "axios";

const API_KEY = import.meta.env.VITE_NEWS_API_KEY; 
const BASE_URL = "https://newsapi.org/v2";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 12000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  config.params = { ...(config.params || {}), apiKey: API_KEY };
  return config;
});

export const getTopHeadlines = async ({
  country = "us",
  category = "general",
  page = 1,
  pageSize = 12,
}) => {
  const { data } = await api.get("/top-headlines", {
    params: { country, category, page, pageSize },
  });
  return data;
};

export const searchEverything = async ({
  q,
  sortBy = "publishedAt", 
  page = 1,
  pageSize = 12,
  language = "en",
}) => {
  const { data } = await api.get("/everything", {
    params: { q, sortBy, page, pageSize, language },
  });
  return data;
};
