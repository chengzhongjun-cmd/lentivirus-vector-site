import ArticleIndex from "@/components/ArticleIndex";
import { localizedUrls } from "@/lib/seo";
export const metadata = {
  title: "慢病毒载体制造、CMC 与体内 CAR-T | 中文文章摘要",
  description: "按主题浏览慢病毒载体上游、下游、效价分析、CMC、技术转移及体内 CAR-T 临床研究的中文摘要。",
  alternates: localizedUrls("/articles", true),
};
export default function Page() { return <ArticleIndex chinese />; }
