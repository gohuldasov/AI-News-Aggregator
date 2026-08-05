import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { getArticle } from "../api/newsApi";

function ArticleDetail() {
  const { slug } = useParams();

  const {
    data: article,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["article", slug],
    queryFn: () => getArticle(slug!),
    enabled: !!slug,
  });

  if (isLoading) return <h1>Loading...</h1>;

  if (isError || !article)
    return <h1>Article not found.</h1>;

  return (
    <div className="mx-auto max-w-5xl p-6">
      <img
        src={article.image_url}
        alt={article.title}
        className="h-96 w-full rounded-2xl object-cover"
      />

      <h1 className="mt-8 text-4xl font-bold">
        {article.title}
      </h1>

      <p className="mt-4 text-gray-600">
        {article.description}
      </p>

      <div className="mt-8 whitespace-pre-wrap">
        {article.content}
      </div>

      {article.ai_summary && (
        <div className="mt-10 rounded-2xl bg-blue-50 p-6">
          <h2 className="mb-3 text-2xl font-bold">
            🤖 AI Summary
          </h2>

          <p>{article.ai_summary}</p>
        </div>
      )}
    </div>
  );
}

export default ArticleDetail;