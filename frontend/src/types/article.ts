export interface Category {
  id: number;
  name: string;
}

export interface Source {
  id: number;
  name: string;
  rss_url: string;
  category: string;
}

export interface Article {
  id: number;
  title: string;
  slug: string;
  description: string;
  content: string;
  image_url: string;
  article_url: string;
  author: string;
  source: Source;
  category: Category;
  published_at: string;
  ai_summary: string;
  is_ai_summarized: boolean;
}

export interface PaginatedArticles {
  count: number;
  next: string | null;
  previous: string | null;
  results: Article[];
}