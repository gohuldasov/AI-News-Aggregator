import { useQuery } from "@tanstack/react-query";
import { getBookmarks } from "../api/bookmarkApi";

export function useBookmarks() {
  return useQuery({
    queryKey: ["bookmarks"],
    queryFn: getBookmarks,
  });
}