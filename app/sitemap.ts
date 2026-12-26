import { profiles, indexable } from "@/lib/profiles";
import { terms, root, reviewed } from "@/lib/glossary";
import type { MetadataRoute } from "next";
import { SITE, articles } from "@/lib/editorial";
import { localizedUrls } from "@/lib/seo";

function bilingual(path = "", date?: string | null) {
  const { languages } = localizedUrls(path);
  return [languages.en, languages["zh-CN"]].map(url => ({
    url, alternates: { languages }, lastModified: url === languages.en ? date ?? undefined : undefined,
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...bilingual(),
    ...bilingual("/articles"),
    {url: SITE + "/intelligence"},
    {url: SITE + "/value-chain", lastModified: "2026-12-25"},
    {url: SITE + "/directory/suppliers", lastModified: "2026-12-25"},
    {url: SITE + "/directory/gmp-plasmid-dna-suppliers", lastModified: "2026-12-25"},
    {url: SITE + "/directory/lvv-upstream-suppliers", lastModified: "2026-12-25"},
    {url: SITE + "/directory/lvv-downstream-suppliers", lastModified: "2026-12-25"},
    {url: SITE + "/directory/lentiviral-vector-cdmo/us", lastModified: "2026-12-21"},
    {url: SITE + "/directory/lentiviral-vector-cdmo/asia", lastModified: "2026-12-24"},
    {url: SITE + "/directory/lentiviral-vector-cdmo/europe", lastModified: "2026-12-25"},
    ...profiles.filter(indexable).map(p => ({url: SITE + "/companies/" + p.slug})),
    ...[root, ...terms.map(t => root + "/" + t.slug)].map(path => ({url: SITE + path, lastModified: reviewed})),
    ...["about", "collaborate", "request-cdmo-shortlist", "tools", "tools/lvv-cogs-calculator", "tools/cdmo-scorecard", "tracker", "directory/lentiviral-vector-cdmo", "privacy", "terms"]
      .map(path => ({ url: SITE + "/" + path })),
    ...articles.flatMap(article => bilingual("/articles/" + article.slug, article.date)),
  ];
}
