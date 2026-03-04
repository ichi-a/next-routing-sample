import Link from "next/link";

const Home = () => {
  return (
    <div className="container">

      <p>App Routerを使ったページ遷移を練習します。</p>
      <Link href="/articles">記事一覧を見る</Link>
    </div>
  );
};
export default Home;
