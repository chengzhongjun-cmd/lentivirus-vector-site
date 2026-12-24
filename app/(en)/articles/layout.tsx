import NewsletterSignup from "@/components/NewsletterSignup";

export default function ArticleLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="article-reading">{children}</div>
      <NewsletterSignup context="article" />
    </>
  );
}
