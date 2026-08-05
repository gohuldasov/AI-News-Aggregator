import api from "./axios";
import type { PaginatedArticles, Article, Category } from "../types/article";

export const getArticles = async (
  search?: string,
  category?: string
): Promise<PaginatedArticles> => {
  const response = await api.get("/news/articles/", {
    params: {
      search: search || undefined,
      category: category === "All" ? undefined : category,
    },
  });

  return response.data;
};

export const getArticle = async (slug: string) => {
  const response = await api.get<Article>(`/news/articles/${slug}/`);

  return response.data;
};

export const getCategories = async () => {
  const response = await api.get<Category[]>("/news/categories/");

  return response.data;
};