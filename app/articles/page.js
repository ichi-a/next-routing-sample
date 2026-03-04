import { articles } from "@/data/articles";
import ArticleCard from "@/components/ArticleCard";

export const metadata = {
  title: "Articles"
};

const ArticlePage = () => {
  return (
    <div className="container">
      <h1>記事一覧</h1>
      {articles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}
    </div>
  )
}

export default ArticlePage;
