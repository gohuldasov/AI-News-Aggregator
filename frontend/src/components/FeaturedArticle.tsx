import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Article } from "../types/article";

interface Props {
  article: Article;
}

export default function FeaturedArticle({ article }: Props) {
  return (
    <section className="relative overflow-hidden rounded-3xl">
      <img
        src={
          article.image_url ||
          "https://placehold.co/1600x700?text=Breaking+News"
        }
        alt={article.title}
        className="h-[450px] w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

      <div className="absolute bottom-0 left-0 p-8 text-white">
        <span className="rounded-full bg-red-600 px-4 py-1 text-sm font-semibold">
          🔥 Breaking News
        </span>

        <h1 className="mt-4 max-w-3xl text-4xl font-bold">
          {article.title}
        </h1>

        <p className="mt-4 max-w-2xl text-lg opacity-90">
          {article.description}
        </p>

        <Link
          to={`/article/${article.slug}`}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200"
        >
          Read Article
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}