import "./globals.css"
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: {
    template: "%s | Next.js Routing Sample",
    default: "Next.js Routing Sample"
  },
  description: "App Routerを練習するためのサンプルサイトです。"
}

const RootLayout = ({children}) => {
  return (
    <html lang="ja">
      <body>
        <Header />
        <main className="container">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;
