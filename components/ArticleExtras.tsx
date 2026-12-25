import Link from "next/link";
import { findArticle } from "@/lib/editorial";
import { searchContent } from "@/lib/search-content";

export function ArticleIntro({ slug, sections }: { slug: string; sections: { id: string; title: string }[] }) {
  const a = findArticle(slug);
  if (!a) return null;
  const longGuide = ["fda-potency-assurance-in-vivo-car-t","lvv-downstream-purification-platforms","tech-transfer-destroys-car-t-startups"].includes(slug);
  return <>
    <div className="my-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm sm:p-5">
      <p className="font-semibold text-teal-800">{a.category}</p>
      <p className="mt-2"><Link href="/about#editorial-team" className="font-medium text-teal-800 underline" prefetch={false}>LentivirusVector.com editorial team</Link>{a.date ? <> · <time dateTime={a.date}>{a.date}</time></> : " · Publication date not recorded"}</p>
      <p className="mt-3"><a href={"/zh/articles/" + slug} className="font-semibold text-teal-800 underline">中文摘要 / Chinese executive summary</a></p>
    </div>
    <details className={"mb-7 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 "+(longGuide?"xl:hidden":"")}>
      <summary className="cursor-pointer font-semibold text-slate-900">In this article <span className="ml-1 text-sm font-normal text-slate-500">· {sections.length} sections</span></summary>
      <nav aria-label="Table of contents"><ul className="mt-3 grid gap-x-5 gap-y-1 text-sm sm:grid-cols-2">{sections.map(s => <li key={s.id}><a className="block rounded py-2 text-teal-800 hover:underline" href={"#" + s.id}>{s.title}</a></li>)}</ul></nav>
    </details>
    {longGuide && <aside className="article-toc-rail hidden xl:block"><nav aria-label="Article section navigation" className="rounded-xl border border-slate-200 bg-slate-50 p-4"><h2 className="mb-3 text-sm font-bold text-slate-900">In this article</h2><ul className="space-y-2 text-sm">{sections.map(s=><li key={s.id}><a href={"#"+s.id} className="block text-teal-800 hover:underline">{s.title}</a></li>)}</ul></nav></aside>}
  </>;
}

export function ArticleEnd({ slug }: { slug: string }) {
  const a = findArticle(slug);
  const clinical = a?.category.toLowerCase().includes("clinical") || slug.includes("clinical");
  const related = a ? searchContent[a.slug].related.map(findArticle).filter(item => item !== undefined) : [];
  return <aside className="mt-10 space-y-5 border-t border-slate-200 pt-7">
    <h2 className="text-xl font-bold">Continue exploring</h2>
    <ul className="grid gap-2 sm:grid-cols-3">{related.map(item => <li key={item.slug}><a className="block h-full rounded-xl border border-slate-200 bg-white p-4 font-semibold leading-snug text-slate-900 hover:border-teal-700 hover:text-teal-800" href={"/articles/" + item.slug}><span className="mb-2 block text-xs font-medium text-teal-800">{item.category}</span>{item.title} <span aria-hidden="true">→</span></a></li>)}</ul>
    <div className="grid gap-2 sm:grid-cols-2">
      <a className="rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 font-semibold text-teal-900 hover:border-teal-700" href={clinical ? "/tracker" : "/tools/lvv-cogs-calculator"}>{clinical ? "Explore the clinical tracker" : "Estimate LVV manufacturing costs"} →</a>
      <Link className="rounded-lg border border-slate-300 px-4 py-3 font-semibold hover:border-teal-700" href="/tools/cdmo-scorecard" prefetch={false}>Compare CDMO partners →</Link>
    </div>
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-teal-800"><Link href="/directory/lentiviral-vector-cdmo" className="underline" prefetch={false}>Global lentiviral vector CDMO directory</Link><Link href="/directory/gmp-plasmid-dna-suppliers" className="underline" prefetch={false}>GMP plasmid DNA suppliers</Link><Link href="/glossary" className="underline" prefetch={false}>LVV technical glossary</Link></div>
    <p className="text-sm leading-6 text-slate-600">Independent, operator-informed perspectives on LVV process development, manufacturing, analytical readiness, and technology transfer. <Link className="text-teal-800 underline" href="/about" prefetch={false}>Editorial policy and corrections</Link> · <Link href="/collaborate" className="text-teal-800 underline" prefetch={false}>Discuss collaboration</Link>.</p>
  </aside>;
}
