import { Calendar, Sparkles } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { Article } from "../types/article";
import { Link } from "react-router-dom";
import { Bookmark } from "lucide-react";
import { useToggleBookmark } from "../hooks/useToggleBookmark";
interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const { mutate } = useToggleBookmark();
  return (
    <Link to={`/article/${article.slug}`}>
      <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
        <div className="relative overflow-hidden">
          <img
            src={
              article.image_url ||
              "https://placehold.co/800x500?text=No+Image"
            }
            alt={article.title}
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
          />

          <span className="absolute left-4 top-4 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
            {article.category.name}
          </span>

          {article.is_ai_summarized && (
            <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-purple-600 px-3 py-1 text-xs font-semibold text-white">
              <Sparkles size={14} />
              AI Summary
            </span>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              mutate(article.id);
            }}
            className="absolute bottom-4 right-4 rounded-full bg-white p-2 shadow transition hover:scale-110"
          >
            <Bookmark size={18} />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <h2 className="line-clamp-2 text-xl font-bold text-slate-900">
            {article.title}
          </h2>

          <p className="line-clamp-3 text-sm text-slate-600">
            {article.description}
          </p>

          <div className="flex items-center justify-between border-t pt-4 text-sm text-slate-500">
            <span className="font-medium">
              {article.source.name}
            </span>

            <span className="flex items-center gap-1">
              <Calendar size={15} />
              {formatDistanceToNow(
                new Date(article.published_at),
                {
                  addSuffix: true,
                }
              )}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}