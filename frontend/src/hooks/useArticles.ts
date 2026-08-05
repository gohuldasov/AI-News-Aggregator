import { useQuery } from "@tanstack/react-query";
import { getArticles } from "../api/newsApi";

export function useArticles(search: string, category: string) {
  return useQuery({
    queryKey: ["articles", search, category],
    queryFn: () => getArticles(search, category),
  });
}