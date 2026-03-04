import { articles } from "@/data/articles";

export const generateMetadata = async ({params}) => {
  const {slug} = await params;
  return {
    title: slug,
  };
};
// paramsは非同期
const ArticleDetail = async ({params}) => {
  const {slug} = await params;
  const article = articles.find((a) => a.slug === slug);

  if(!article) return <p>記事が見つかりません</p>;

  return (
    <div className="container">
      <h1>{article.title}</h1>
      <p>{article.content}</p>
    </div>
  );
};

export default ArticleDetail;
