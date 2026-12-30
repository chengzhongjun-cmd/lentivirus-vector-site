"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import AnalyticsConsent from "./AnalyticsConsent";

type NavItem = { href: string; label: string; active?: boolean };

function ReadingProgress({ path }: { path: string }) {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const article = document.querySelector(".article-reading main");
    if (!article) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = article.getBoundingClientRect();
      const header = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
      const available = Math.max(1, rect.height - (window.innerHeight - header));
      const progress = Math.min(1, Math.max(0, (header - rect.top) / available));
      if (bar.current) bar.current.style.transform = "scaleX(" + progress + ")";
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(article);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [path]);
  return <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-slate-200"><div ref={bar} className="h-full origin-left scale-x-0 bg-teal-600" /></div>;
}

export default function PublicationChrome({ lang, children }: { lang: "en" | "zh"; children: React.ReactNode }) {
  const path = usePathname();
  const zh = lang === "zh";
  const home = zh ? "/zh" : "/";
  const articlePath = /^(?:\/zh)?\/articles(?:\/[^/]+)?$/.test(path);
  const newsletterHref = articlePath || path === "/tracker" || path === home ? "#newsletter" : home + "#newsletter";
  const translated = articlePath || path === "/" || path === "/zh";
  const alternate = articlePath ? (zh ? path.replace(/^\/zh/, "") : "/zh" + path) : (zh ? "/" : "/zh");
  const [languageNotice, setLanguageNotice] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  const mobile = useRef<HTMLDetailsElement>(null);
  const close = () => { header.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach(d=>{d.open=false;}); };
  useEffect(() => {
    const outside = (e: PointerEvent) => { if (!header.current?.contains(e.target as Node)) header.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach(d=>{d.open=false;}); };
    document.addEventListener("pointerdown",outside);
    return ()=>document.removeEventListener("pointerdown",outside);
  }, []);
  const articleBase = zh ? "/zh/articles" : "/articles";
  const link = (href:string, en:string, cn:string): NavItem => ({href,label:zh?cn:en,active:path===href});
  const supplierLinks = [
    link("/directory/suppliers","Supplier directory overview","供应商目录总览"),
    link("/value-chain","LVV Value Chain Map","LVV 价值链地图"),
    link("/directory/lentiviral-vector-cdmo","Global LVV CDMOs","全球 LVV CDMO"),
    link("/directory/lentiviral-vector-cdmo/us","U.S. LVV CDMOs","美国 LVV CDMO"),
    link("/directory/gmp-plasmid-dna-suppliers","GMP plasmid DNA suppliers","GMP 质粒 DNA 供应商"),
    link("/directory/lvv-upstream-suppliers","Upstream suppliers","上游供应商"),
    link("/directory/lvv-downstream-suppliers","Downstream suppliers","下游供应商"),
  ];
  const groups = [
    {label:zh?"洞察":"Insights", active:articlePath, links:[
      link(articleBase,"All articles","全部文章"),
      link(articleBase+"#manufacturing","Manufacturing (USP & DSP)","制造（上游与下游）"),
      link(articleBase+"#analytical","Analytical development & potency","分析开发与效价"),
      link(articleBase+"#cmc","CMC & technology transfer","CMC 与技术转移"),
      link(articleBase+"#clinical","Clinical intelligence","临床情报"),
      link(home+"#expertise","Technical focus","技术领域")]},
    {label:zh?"供应商":"Suppliers",active:path.startsWith("/directory/")||path.startsWith("/companies/")||path==="/value-chain",links:supplierLinks},
    {label:zh?"数据与工具":"Data & Tools",active:path==="/tracker"||path.startsWith("/tools")||path.startsWith("/glossary"),links:[
      link("/tracker","Clinical tracker","临床追踪"),link("/tools","Tools & calculators","工具与计算器"),link("/tools/lvv-cogs-calculator","LVV COGS calculator","LVV 成本计算器"),link("/tools/cdmo-scorecard","CDMO selection scorecard","CDMO 选择评分表"),link("/glossary","Technical glossary","技术术语表")]},
    {label:zh?"商业合作":"Corporate",active:path==="/intelligence"||path==="/collaborate",links:[
      link("/intelligence","Corporate intelligence","企业情报"),link("/collaborate?type=sponsorship","Sponsorship","赞助合作"),link("/collaborate","Collaborate & contact","合作与联系")]},
    {label:zh?"关于":"About",active:path==="/about"||path==="/privacy"||path==="/terms",links:[
      link("/about","About & editorial policy","关于与编辑政策"),link("/about#editorial-team","Editorial team","编辑团队"),link("/privacy","Privacy","隐私"),link("/terms","Terms","使用条款")]},
  ];
  const navLink = (item: NavItem) => <a key={item.href} href={item.href} onClick={close} aria-current={path === item.href?"page":undefined} className={"block rounded-md px-3 py-2.5 text-sm "+(item.active?"bg-teal-50 font-semibold text-teal-900":"font-medium text-slate-700 hover:bg-slate-100 hover:text-teal-900")}>{item.label}{zh&&!item.href.startsWith("/zh")?<span className="ml-2 text-xs text-slate-500">英文</span>:null}</a>;
  const language = (className:string) => translated ? <a href={alternate} hrefLang={zh?"en":"zh-CN"} onClick={close} className={className}>{zh?"English":"中文"}</a> : <button type="button" onClick={()=>{close();setLanguageNotice(languageNotice===path?null:path);}} aria-expanded={languageNotice===path} aria-controls="translation-notice" className={className}>中文</button>;
  return <>
    <a href="#publication-content" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded focus:bg-white focus:p-3">{zh ? "跳至正文" : "Skip to content"}</a>
    <header ref={header} className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur" onKeyDown={event=>{if(event.key==="Escape"){const opened=header.current?.querySelector<HTMLDetailsElement>("details[open]");close();opened?.querySelector("summary")?.focus();setLanguageNotice(null);}}}>
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
        <a href={home} onClick={close} className="shrink-0 text-[15px] font-bold tracking-tight text-slate-950 sm:text-lg">LentivirusVector<span className="text-teal-700">.com</span></a>
        <nav aria-label={zh?"主导航":"Main navigation"} className="hidden items-center gap-1 text-sm lg:flex">
          {groups.map((group,i)=><details key={group.label} className="relative" onToggle={e=>{const target=e.currentTarget;if(target.open)header.current?.querySelectorAll<HTMLDetailsElement>("nav[aria-label] > details[open]").forEach(d=>{if(d!==target)d.open=false;});}}>
            <summary className={"cursor-pointer list-none whitespace-nowrap rounded-md px-2 py-3 font-medium "+(group.active?"bg-teal-50 text-teal-900":"text-slate-700 hover:bg-slate-100")}>{group.label} <span aria-hidden="true">⌄</span></summary>
            <div className={"absolute top-full mt-1 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-lg "+(i>=3?"right-0":"left-0")}>{group.links.map(navLink)}</div>
          </details>)}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a href="/members" onClick={close} className="rounded-lg px-2 py-2.5 text-xs font-semibold text-teal-900 hover:bg-teal-50 sm:px-3 sm:text-sm">{zh?"会员":"Account"}</a>
          {language("hidden rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 sm:inline-block")}
          <a href={newsletterHref} onClick={close} className="rounded-lg bg-teal-800 px-2.5 py-3 text-xs font-semibold whitespace-nowrap text-white hover:bg-teal-900 sm:px-4 sm:text-sm">{zh?"订阅":"Subscribe"}</a>
          <details ref={mobile} className="lg:hidden">
            <summary aria-label={zh?"网站菜单":"Site menu"} className="cursor-pointer list-none rounded-lg border border-slate-200 p-2.5 text-slate-800 hover:bg-slate-50"><span aria-hidden="true" className="block text-xl leading-5">☰</span></summary>
            <nav aria-label={zh?"移动导航":"Mobile navigation"} className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-slate-200 bg-white px-3 py-3 shadow-lg sm:px-6">
              {groups.map(group=><details key={group.label} className="border-b border-slate-100"><summary className="cursor-pointer px-3 py-3 font-semibold text-slate-800">{group.label}</summary><div className="pb-2 pl-3">{group.links.map(navLink)}</div></details>)}
              {language("block rounded-md px-3 py-3 text-sm font-semibold text-teal-800")}
            </nav>
          </details>
        </div>
      </div>
      {articlePath && <ReadingProgress path={path} />}
    </header>
    {languageNotice===path&&!translated && <aside id="translation-notice" role="status" className="border-b border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-950"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3"><span>本页暂未提供中文版本。 This page is currently available in English only.</span><div className="flex flex-wrap gap-4"><Link href="/zh" onClick={()=>setLanguageNotice(null)} className="font-semibold underline">中文首页</Link><Link href="/zh/articles" onClick={()=>setLanguageNotice(null)} className="font-semibold underline">中文文章</Link><button type="button" onClick={()=>setLanguageNotice(null)} className="font-semibold underline">继续阅读 / Continue in English</button></div></div></aside>}
    <div id="publication-content" className="min-w-0 flex-1" tabIndex={-1}>{children}</div>
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div><p className="text-lg font-bold text-white">LentivirusVector.com</p><p className="mt-3 max-w-lg text-sm leading-6">{zh ? "独立技术出版平台，专注慢病毒载体、体内 CAR-T 与细胞基因治疗产业化。" : "Independent editorial publication on lentiviral vectors, in vivo CAR-T and CGT industrialization."}</p><p className="mt-5 text-sm">© {new Date().getFullYear()} LentivirusVector.com</p></div>
        <nav aria-label={zh ? "探索内容" : "Explore"} className="grid grid-cols-2 content-start gap-x-3 gap-y-3 text-sm md:grid-cols-1">
          {[link(articleBase,"Articles","文章"),...supplierLinks,link("/tracker","Clinical tracker","临床追踪"),link("/tools","Tools","工具"),link("/glossary","Glossary","术语表"),link("/intelligence","Corporate intelligence","企业情报")].map(item => <a key={item.href} className="hover:text-white hover:underline" href={item.href}>{item.label}</a>)}
        </nav>
        <nav aria-label={zh ? "页脚导航" : "Footer navigation"} className="grid grid-cols-2 content-start gap-x-3 gap-y-3 text-sm md:grid-cols-1">
          {[[newsletterHref,zh?"订阅":"Newsletter"],["/collaborate",zh?"合作与联系":"Collaboration & contact"],["/collaborate?type=sponsorship",zh?"赞助合作":"Sponsorship"],["/about",zh?"关于与编辑政策":"About & editorial policy"],["/privacy",zh?"隐私（英文）":"Privacy"],["/terms",zh?"使用条款（英文）":"Terms"],["/rss.xml","RSS"]].map(([href,label])=><a className="hover:text-white hover:underline" key={href} href={href}>{label}</a>)}
          <AnalyticsConsent zh={zh} />
        </nav>
      </div>
    </footer>
  </>;
}
