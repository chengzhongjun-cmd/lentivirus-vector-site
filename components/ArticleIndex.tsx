import Link from "next/link";
import { articles, findArticle } from "@/lib/editorial";
import { Breadcrumbs } from "./SeoMarkup";

const groups = [
  { id: "cdmo", title: "CDMO & manufacturing strategy", zh: "CDMO 与制造策略", slugs: ["how-to-select-a-lentiviral-vector-cdmo"] },
  { id: "manufacturing", title: "Lentiviral vector manufacturing", zh: "慢病毒载体制造", slugs: ["lentiviral-vector-manufacturing", "lvv-upstream-manufacturing", "lvv-downstream-purification-platforms"] },
  { id: "analytical", title: "Analytical development & potency", zh: "分析开发与效价", slugs: ["fda-potency-assurance-in-vivo-car-t", "beyond-functional-titer"] },
  { id: "cmc", title: "CMC strategy & technology transfer", zh: "CMC 策略与技术转移", slugs: ["qbd-vs-speed", "tech-transfer-destroys-car-t-startups"] },
  { id: "clinical", title: "Clinical intelligence", zh: "临床情报", slugs: ["in-vivo-car-t-clinical-results-2026", "anito-cel-vs-carvykti"] },
];
export default function ArticleIndex({ chinese = false }: { chinese?: boolean }) {
  const base = chinese ? "/zh/articles" : "/articles";
  return <main className="mx-auto max-w-6xl px-5 py-12 text-slate-950">
    <Breadcrumbs chinese={chinese} items={[{ name: chinese ? "中文文章摘要" : "Articles", path: base }]} />
    <h1 className="text-4xl font-bold tracking-tight">{chinese ? "慢病毒载体制造与体内 CAR-T 中文文章摘要" : "Lentiviral Vector Manufacturing & In Vivo CAR-T Articles"}</h1>
    <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">{chinese ? "按技术主题浏览中文摘要；完整文章、图表及参考文献请阅读英文原文。" : "Explore independent technical guides and scientific analysis by topic, from upstream and downstream manufacturing to potency assurance, technology transfer and clinical evidence."}</p>
    {groups.map(g => <section key={g.title} id={g.id} className="mt-10 scroll-mt-20">
      <h2 className="text-2xl font-bold">{chinese ? g.zh : g.title}</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">{g.slugs.map(slug => {
        const a = findArticle(slug);
        if (!a) return null;
        return <li key={slug} className="rounded-xl border border-slate-200 p-5">
          <a className="text-lg font-semibold text-teal-800 hover:underline" href={base + "/" + slug}>{chinese ? a.zhTitle : a.title}</a>
          <p className="mt-2 text-sm leading-6 text-slate-700">{chinese ? a.zhSummary : a.summary}</p>
          {!chinese && a.date && <time className="mt-3 block text-xs text-slate-500" dateTime={a.date}>{a.date}</time>}
        </li>;
      })}</ul>
    </section>)}
    {!chinese && <section className="mt-10 border-t border-slate-200 pt-6">
      <h2 className="text-xl font-bold">Practical LVV resources</h2>
      <ul className="mt-3 space-y-2 text-teal-800 underline">
        <li><Link href="/directory/lentiviral-vector-cdmo" prefetch={false}>Global lentiviral vector CDMO directory</Link></li>
        <li><Link href="/directory/gmp-plasmid-dna-suppliers" prefetch={false}>GMP plasmid DNA supplier directory</Link></li>
        <li><Link href="/tools/lvv-cogs-calculator" prefetch={false}>LVV manufacturing cost calculator</Link></li>
        <li><Link href="/glossary" prefetch={false}>Lentiviral vector technical glossary</Link></li>
        <li><Link href="/tracker" prefetch={false}>In vivo CAR-T clinical tracker</Link></li>
      </ul>
    </section>}
    <p className="mt-8 text-sm text-slate-600">{articles.length} {chinese ? "篇文章摘要" : "articles"} · <a href={chinese ? "/articles" : "/zh/articles"} hrefLang={chinese ? "en" : "zh-CN"} className="text-teal-800 underline">{chinese ? "English articles" : "中文摘要"}</a></p>
  </main>;
}
