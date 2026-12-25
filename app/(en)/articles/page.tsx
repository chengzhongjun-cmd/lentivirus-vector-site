import ArticleIndex from "@/components/ArticleIndex";
import { localizedUrls } from "@/lib/seo";
export const metadata = {
  title: "Lentiviral Vector & In Vivo CAR-T Articles | Manufacturing, CMC & Analytics",
  description: "Browse LVV technical guides, manufacturing platform comparisons, potency assurance, technology transfer, clinical data and CMC strategy by topic.",
  alternates: localizedUrls("/articles"),
};
export default function Page() { return <ArticleIndex />; }
