"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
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
  const alternate = articlePath ? (zh ? path.replace(/^\/zh/, "") : "/zh" + path) : (zh ? "/" : "/zh");
  const mobile = useRef<HTMLDetailsElement>(null);
  const more = useRef<HTMLDetailsElement>(null);
  const supplierMenu = useRef<HTMLDetailsElement>(null);
  const close = () => { if (mobile.current) mobile.current.open = false; if (more.current) more.current.open = false; if (supplierMenu.current) supplierMenu.current.open = false; };
  const primary: NavItem[] = [
    { href: home.replace(/\/$/, "") + "/articles", label: zh ? "文章" : "Articles", active: articlePath },
    { href: "/tracker", label: zh ? "临床追踪" : "Clinical tracker", active: path === "/tracker" },
    { href: "/directory/suppliers", label: zh ? "供应商" : "Suppliers", active: path.startsWith("/directory/") || path.startsWith("/companies/") || path === "/value-chain" },
    { href: "/tools", label: zh ? "工具" : "Tools", active: path.startsWith("/tools") },
    { href: "/collaborate", label: zh ? "合作" : "Collaborate", active: path === "/collaborate" },
  ];
  const supplierLinks: NavItem[] = [
    { href: "/directory/suppliers", label: zh ? "供应商目录总览" : "Supplier directory overview", active: path === "/directory/suppliers" },
    { href: "/value-chain", label: zh ? "LVV 价值链地图" : "LVV Value Chain Map", active: path === "/value-chain" },
    { href: "/directory/lentiviral-vector-cdmo", label: zh ? "慢病毒载体 CDMO" : "LVV CDMO", active: path.startsWith("/directory/lentiviral-vector-cdmo") || path.startsWith("/companies/") },
    { href: "/directory/gmp-plasmid-dna-suppliers", label: zh ? "GMP 质粒 DNA 供应商" : "GMP plasmid DNA suppliers", active: path === "/directory/gmp-plasmid-dna-suppliers" },
    { href: "/directory/lvv-upstream-suppliers", label: zh ? "LVV 上游供应商" : "LVV Upstream Suppliers", active: path === "/directory/lvv-upstream-suppliers" },
    { href: "/directory/lvv-downstream-suppliers", label: zh ? "LVV 下游供应商" : "LVV Downstream Suppliers", active: path === "/directory/lvv-downstream-suppliers" },
  ];
  const secondary: NavItem[] = [
    { href: home + "#expertise", label: zh ? "技术领域" : "Technical focus" },
    { href: "/glossary", label: zh ? "技术术语表" : "Glossary", active: path.startsWith("/glossary") },
    { href: "/intelligence", label: zh ? "企业情报" : "Corporate intelligence", active: path === "/intelligence" },
    { href: "/about", label: zh ? "关于我们" : "About", active: path === "/about" },
  ];
  const navLink = (item: NavItem, compact = false) => <a key={item.href} href={item.href} onClick={close} aria-current={path === item.href ? "page" : undefined} className={(compact ? "block rounded-md px-3 py-2.5 " : "inline-flex items-center whitespace-nowrap rounded-md px-2 py-3 ") + (item.active ? "bg-teal-50 font-semibold text-teal-900" : "font-medium text-slate-700 hover:bg-slate-100 hover:text-teal-900")}>{item.label}{zh && compact && !item.href.startsWith("/zh") ? <span className="ml-2 text-xs text-slate-500">英文</span> : null}</a>;
  return <>
    <a href="#publication-content" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded focus:bg-white focus:p-3">{zh ? "跳至正文" : "Skip to content"}</a>
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur" onKeyDown={event => { if (event.key === "Escape") { const opened = mobile.current?.open ? mobile.current : more.current?.open ? more.current : supplierMenu.current?.open ? supplierMenu.current : null; close(); opened?.querySelector("summary")?.focus(); } }}>
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
        <a href={home} onClick={close} className="shrink-0 text-[15px] font-bold tracking-tight text-slate-950 sm:text-lg">LentivirusVector<span className="text-teal-700">.com</span></a>
        <nav aria-label={zh ? "主导航" : "Main navigation"} className="hidden items-center gap-0.5 text-sm xl:flex">
          {primary.map(item => item.href === "/directory/suppliers" ? <details key={item.href} ref={supplierMenu} className="relative">
            <summary className={"cursor-pointer list-none rounded-md px-2 py-3 font-medium " + (item.active ? "bg-teal-50 text-teal-900" : "text-slate-700 hover:bg-slate-100")}>{item.label} <span aria-hidden="true">⌄</span></summary>
            <div className="absolute left-0 top-full mt-1 min-w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">{supplierLinks.map(link => navLink(link, true))}</div>
          </details> : navLink(item))}
          <details ref={more} className="relative">
            <summary className="cursor-pointer list-none rounded-md px-2 py-3 font-medium text-slate-700 hover:bg-slate-100">{zh ? "更多" : "More"} <span aria-hidden="true">⌄</span></summary>
            <div className="absolute right-0 top-full mt-1 min-w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">{secondary.map(item => navLink(item, true))}</div>
          </details>
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a href={alternate} hrefLang={zh ? "en" : "zh-CN"} className="hidden rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 sm:inline-block">{zh ? "English" : "中文"}</a>
          <a href={newsletterHref} onClick={close} className="rounded-lg bg-teal-800 px-2.5 py-3 text-xs font-semibold whitespace-nowrap text-white hover:bg-teal-900 sm:px-4 sm:text-sm">{zh ? "订阅" : "Subscribe"}</a>
          <details ref={mobile} className="xl:hidden">
            <summary aria-label={zh ? "网站菜单" : "Site menu"} className="cursor-pointer list-none rounded-lg border border-slate-200 p-2.5 text-slate-800 hover:bg-slate-50">
              <span aria-hidden="true" className="block text-xl leading-5">☰</span>
            </summary>
            <nav aria-label={zh ? "移动导航" : "Mobile navigation"} className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-slate-200 bg-white px-3 py-3 text-base shadow-lg sm:px-6">
              {primary.map(item => item.href === "/directory/suppliers" ? <div key={item.href} className="px-3 py-2"><p className="text-xs font-semibold text-slate-500">{item.label}</p>{supplierLinks.map(link => navLink(link, true))}</div> : navLink(item, true))}
              <div className="my-2 border-t border-slate-200" />
              {secondary.map(item => navLink(item, true))}
              <a href={alternate} hrefLang={zh ? "en" : "zh-CN"} onClick={close} className="block rounded-md px-3 py-2.5 font-semibold text-teal-800">{zh ? "English" : "中文"}</a>
            </nav>
          </details>
        </div>
      </div>
      {articlePath && <ReadingProgress path={path} />}
    </header>
    <div id="publication-content" className="min-w-0 flex-1" tabIndex={-1}>{children}</div>
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div><p className="text-lg font-bold text-white">LentivirusVector.com</p><p className="mt-3 max-w-lg text-sm leading-6">{zh ? "独立技术出版平台，专注慢病毒载体、体内 CAR-T 与细胞基因治疗产业化。" : "Independent editorial publication on lentiviral vectors, in vivo CAR-T and CGT industrialization."}</p><p className="mt-5 text-sm">© {new Date().getFullYear()} LentivirusVector.com</p></div>
        <nav aria-label={zh ? "探索内容" : "Explore"} className="grid grid-cols-2 content-start gap-x-3 gap-y-3 text-sm md:grid-cols-1">
          {primary.filter(item => item.href !== "/collaborate").concat(supplierLinks.slice(1), secondary.slice(0, 3)).map(item => <a key={item.href} className="hover:text-white hover:underline" href={item.href}>{item.label}</a>)}
        </nav>
        <nav aria-label={zh ? "页脚导航" : "Footer navigation"} className="grid grid-cols-2 content-start gap-x-3 gap-y-3 text-sm md:grid-cols-1">
          {[[newsletterHref,zh?"订阅":"Newsletter"],["/collaborate",zh?"合作与联系":"Collaboration & contact"],["/collaborate?type=sponsorship",zh?"赞助合作":"Sponsorship"],["/about",zh?"关于与编辑政策":"About & editorial policy"],["/privacy",zh?"隐私（英文）":"Privacy"],["/terms",zh?"使用条款（英文）":"Terms"],["/rss.xml","RSS"]].map(([href,label])=><a className="hover:text-white hover:underline" key={href} href={href}>{label}</a>)}
          <AnalyticsConsent zh={zh} />
        </nav>
      </div>
    </footer>
  </>;
}
