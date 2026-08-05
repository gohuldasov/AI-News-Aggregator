import { useBookmarks } from "../hooks/useBookmarks";
import ArticleCard from "../components/ArticleCard";

export default function Bookmarks() {
  const { data, isLoading, isError } = useBookmarks();

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (isError) {
    return <h1>Failed to load bookmarks.</h1>;
  }

 if (!data || data.results.length === 0) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl font-bold">
          No bookmarks yet
        </h1>

        <p className="mt-4 text-slate-500">
          Save some articles to read later.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl p-6">
      <h1 className="mb-8 text-4xl font-bold">
        My Bookmarks
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.results.map((bookmark: any) => (
          <ArticleCard
            key={bookmark.id}
            article={bookmark.article}
          />
        ))}
      </div>
    </div>
  );
}