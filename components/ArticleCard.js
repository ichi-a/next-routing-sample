import Link from "next/link";

const ArticleCard = ({article}) => {
  return (
    <div className="card">
      <h2>{article.title}</h2>
      <Link href={`articles/${article.slug}`}>続きを読む</Link>
    </div>
  )
}

export default ArticleCard;
