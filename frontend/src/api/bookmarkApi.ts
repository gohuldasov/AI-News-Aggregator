import api from "./axios";

export async function getBookmarks() {
  const response = await api.get("/bookmarks/");
  console.log(response.data); // temporary
  return response.data;
}

export async function toggleBookmark(articleId: number) {
  const response = await api.post(
    `/bookmarks/toggle/${articleId}/`
  );

  return response.data;
}