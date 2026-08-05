import { useArticles } from "../hooks/useArticles";
import ArticleCard from "../components/ArticleCard";
import Navbar from "../components/Navbar";
import CategoryChips from "../components/CategoryChips";
import { useState } from "react";
import SearchBar from "../components/SearchBar";
import FeaturedArticle from "../components/FeaturedArticle";
function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const { data, isLoading, isError } = useArticles(search, category);

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (isError) {
    return <h1>Something went wrong.</h1>;
  }

  if (!data) return null;

  const featured = data.results[0];
  const articles = data.results.slice(1);

  return (
    <>
      <Navbar />

      <main className="mx-auto max-w-7xl space-y-10 p-6">


        <FeaturedArticle article={featured} />
        <CategoryChips
  selected={category}
  onSelect={setCategory}
/>
        <SearchBar
          value={search}
          onChange={setSearch}
        />
        <h2 className="text-3xl font-bold">
          Latest News
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
            />
          ))}
        </div>
      </main>
    </>
  );
}

export default Home;