import {notFound} from "next/navigation";
import {SITE,findArticle} from "@/lib/editorial";
import {root,terms,termBySlug,reviewed,groups} from "@/lib/glossary";

type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return terms.map(({slug})=>({slug}))}
async function lookup({params}:Props){
  const t=termBySlug.get((await params).slug);
  if(!t) notFound();
  return {...t,title:t.name+(t.short?" ("+t.short+")":""),url:SITE+root+"/"+t.slug};
}
export async function generateMetadata(props:Props){
  const t=await lookup(props);
  return {title:t.title+" | Lentiviral Vector Glossary",description:t.definition,alternates:{canonical:t.url}};
}
export default async function Term(props:Props){
  const t=await lookup(props);
  const article=findArticle(["lentiviral-vector-manufacturing","beyond-functional-titer","qbd-vs-speed","anito-cel-vs-carvykti"][groups.indexOf(t.group)]);
  const schema={"@context":"https://schema.org","@type":"DefinedTerm",name:t.name,url:t.url,alternateName:[t.short,t.zh].filter(Boolean),description:t.definition,inDefinedTermSet:SITE+root};
  return <main className="mx-auto max-w-3xl px-5 py-12 text-slate-950">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <nav className="text-sm font-semibold text-teal-800" aria-label="Breadcrumb"><a href={root} className="underline">LVV glossary</a> / {t.group}</nav>
    <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">{t.title}</h1>
    <p lang="zh-CN" className="mt-3 text-lg text-slate-600">{t.zh}</p>
    <p className="my-8 border-l-4 border-teal-600 pl-5 text-xl leading-8 text-slate-800">{t.definition}</p>
    <h2 className="text-2xl font-semibold">{t.question}</h2>
    <p className="mt-3 text-lg leading-8 text-slate-700">{t.answer}</p>
    <aside className="my-8 rounded-xl bg-slate-50 p-6">
      <h2 className="font-bold">Regulatory reference</h2>
      <a className="mt-2 block text-teal-800 underline underline-offset-4" href={t.source.url}>{t.source.title}</a>
      {article && <><h2 className="mt-6 font-bold">Further reading</h2><a className="mt-2 block text-teal-800 underline underline-offset-4" href={"/articles/"+article.slug}>{article.title}</a></>}
    </aside>
    <h2 className="text-xl font-bold">Related terms</h2>
    <div className="my-4 flex flex-wrap gap-3">{t.related.map(slug=><a className="rounded-lg border border-teal-700 px-3 py-2 font-medium text-teal-800 hover:bg-teal-50" key={slug} href={root+"/"+slug}>{termBySlug.get(slug)!.name}</a>)}</div>
    <p className="mt-10 border-t border-slate-200 pt-5 text-sm text-slate-600">LentivirusVector.com editorial team · <time dateTime={reviewed}>{reviewed}</time></p>
  </main>;
}
