import { SITE, findArticle } from "@/lib/editorial";
import { AUTHOR, searchContent } from "@/lib/search-content";
import ArticleMetaBar from "./ArticleMetaBar";

type Crumb = { name: string; path: string };
const organization = SITE + "/#organization";
const website = SITE + "/#website";
const editorial = SITE + "/about#editorial-team";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function SiteSchema() {
  return <JsonLd data={{ "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": organization, name: "LentivirusVector.com", url: SITE + "/" },
    { "@type": "Organization", "@id": editorial, name: AUTHOR, url: SITE + "/about", parentOrganization: { "@id": organization } },
    { "@type": "WebSite", "@id": website, name: "LentivirusVector.com", url: SITE + "/", publisher: { "@id": organization }, inLanguage: ["en", "zh-CN"] },
  ] }} />;
}

export function Breadcrumbs({ items, chinese = false }: { items: Crumb[]; chinese?: boolean }) {
  const crumbs = [{ name: chinese ? "首页" : "Home", path: chinese ? "/zh" : "/" }, ...items];
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: SITE + item.path })) }} />
    <nav aria-label={chinese ? "面包屑导航" : "Breadcrumbs"} className="mb-4 text-sm leading-6 text-slate-600">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {crumbs.map((item, i) => <li key={item.path} className="flex items-center gap-2">
          {i !== 0 && <span aria-hidden="true">/</span>}
          {i === crumbs.length - 1 ? <span aria-current="page">{item.name}</span> : <a href={item.path} className="font-medium text-teal-800 hover:underline">{item.name}</a>}
        </li>)}
      </ol>
    </nav>
  </>;
}

const readingMinutes:Record<string,number> = {"how-to-select-a-lentiviral-vector-cdmo":8,"fda-potency-assurance-in-vivo-car-t":8,"qbd-vs-speed":3,"in-vivo-car-t-clinical-results-2026":5,"beyond-functional-titer":5,"lvv-downstream-purification-platforms":14,"tech-transfer-destroys-car-t-startups":7,"lvv-upstream-manufacturing":5,"lentiviral-vector-manufacturing":9,"anito-cel-vs-carvykti":4};

export function ArticleSeo({ slug, chinese = false }: { slug: string; chinese?: boolean }) {
  const a = findArticle(slug);
  if (!a) return null;
  const path = (chinese ? "/zh" : "") + "/articles/" + slug;
  const url = SITE + path;
  const headline = chinese ? a.zhTitle : a.title;
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", "@id": url + "#article",
      headline, description: chinese ? a.zhSummary : searchContent[a.slug].description,
      url, mainEntityOfPage: { "@type": "WebPage", "@id": url },
      isPartOf: { "@id": website }, inLanguage: chinese ? "zh-CN" : "en",
      author: { "@type": "Organization", "@id": editorial, name: AUTHOR, url: SITE + "/about" },
      publisher: { "@id": organization }, articleSection: a.category,
      ...(a.date && !chinese ? { datePublished: a.date } : {}),
      ...(chinese ? { isBasedOn: SITE + "/articles/" + slug } : {}),
    }} />
    <Breadcrumbs chinese={chinese} items={[{ name: chinese ? "中文文章摘要" : "Articles", path: chinese ? "/zh/articles" : "/articles" }, { name: headline, path }]} />
    {!chinese && <ArticleMetaBar title={a.title} category={a.category} date={a.date} slug={a.slug} minutes={readingMinutes[a.slug]??1} />}
  </>;
}
