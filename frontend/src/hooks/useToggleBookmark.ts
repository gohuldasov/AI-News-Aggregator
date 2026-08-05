import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toggleBookmark } from "../api/bookmarkApi";

export function useToggleBookmark() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: toggleBookmark,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["bookmarks"],
      });

      queryClient.invalidateQueries({
        queryKey: ["articles"],
      });
    },
  });
}