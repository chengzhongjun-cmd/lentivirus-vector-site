import { localizedUrls } from "@/lib/seo";
import {notFound} from "next/navigation";
import {articles,findArticle} from "@/lib/editorial";
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const a=findArticle((await params).slug); if(!a)return {};
 return {title:a.zhTitle+" | 中文摘要",description:a.zhSummary,alternates:localizedUrls("/articles/"+a.slug,true)};
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const a=findArticle((await params).slug);if(!a)notFound();
 return <main className="mx-auto max-w-3xl px-6 py-16"><a href="/zh#blog" className="font-semibold text-teal-800 underline">返回文章列表</a><p className="mt-8 font-semibold text-teal-800">中文执行摘要</p><h1 className="mt-4 text-4xl font-bold leading-tight">{a.zhTitle}</h1><p className="mt-4 text-slate-600">LentivirusVector.com 编辑团队 {a.date&& <time dateTime={a.date}>· {a.date}</time>}</p><p className="mt-8 text-lg leading-9">{a.zhSummary}</p><p className="mt-6 rounded-xl bg-slate-100 p-5 text-slate-700">这是英文原文的中文摘要，并非全文翻译。详情、图表与引用请阅读英文原文。</p><a className="mt-6 inline-block rounded-lg bg-slate-950 px-6 py-3 font-semibold text-white" href={"/articles/"+a.slug} hrefLang="en">阅读全文（英文）</a><h2 className="mt-12 text-2xl font-bold">更多中文摘要</h2><ul className="mt-4 space-y-3">{articles.filter(x=>x.slug!==a.slug).map(x=><li key={x.slug}><a className="text-teal-800 underline" href={"/zh/articles/"+x.slug}>{x.zhTitle}</a></li>)}</ul></main>;
}
