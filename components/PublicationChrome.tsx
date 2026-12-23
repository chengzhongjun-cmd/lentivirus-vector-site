"use client";
import { usePathname } from "next/navigation";
import AnalyticsConsent from "./AnalyticsConsent";

export default function PublicationChrome({ lang, children }: { lang: "en" | "zh"; children: React.ReactNode }) {
  const path = usePathname();
  const zh = lang === "zh";
  const home = zh ? "/zh" : "/";
  const articlePath = path.match(/^(?:\/zh)?\/articles\/[^/]+$/);
  const newsletterHref = articlePath ? "#newsletter" : home + "#newsletter";
  const alternate = articlePath ? (zh ? path.replace(/^\/zh/, "") : "/zh" + path) : (zh ? "/" : "/zh");
  const links = [
    [home + "#blog", zh ? "文章" : "Articles"],
    [home + "#expertise", zh ? "技术领域" : "Technical focus"],
    ["/glossary", zh ? "技术术语表" : "Glossary"],
    ["/tools", zh ? "工具（英文）" : "Tools"],
    ["/tracker", zh ? "临床追踪（英文）" : "Clinical tracker"],
    ["/directory/lentiviral-vector-cdmo", zh ? "CDMO目录（英文）" : "CDMO directory"],
    ["/collaborate", zh ? "合作（英文）" : "Collaborate"],
    ["/about", zh ? "关于我们（英文）" : "About"],
  ];
  return <>
    <a href="#publication-content" className="sr-only focus:not-sr-only">{zh ? "跳至正文" : "Skip to content"}</a>
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <a href={home} className="font-bold tracking-tight text-slate-950">LentivirusVector<span className="text-teal-700">.com</span></a>
        <nav aria-label={zh ? "主导航" : "Main navigation"} className="order-last flex w-full flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-700 lg:order-none lg:w-auto">
          {links.map(([href,label]) => <a key={href} href={href} className="hover:text-teal-800 hover:underline">{label}</a>)}
        </nav>
        <div className="flex gap-2 items-center">
          <a href={alternate} hrefLang={zh ? "en" : "zh-CN"} className="rounded-full border border-slate-300 px-3 py-2 text-sm font-semibold">{zh ? "English" : "中文"}</a>
          <a href={newsletterHref} className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">{zh ? "订阅" : "Subscribe"}</a>
        </div>
      </div>
    </header>
    <div id="publication-content" className="flex-1">{children}</div>
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-2">
        <div><p className="text-lg font-bold text-white">LentivirusVector.com</p><p className="mt-3 max-w-lg text-sm leading-6">{zh ? "独立技术出版平台，专注慢病毒载体、体内 CAR-T 与细胞基因治疗产业化。" : "Independent editorial publication on lentiviral vectors, in vivo CAR-T and CGT industrialization."}</p><p className="mt-5 text-sm">© {new Date().getFullYear()} LentivirusVector.com</p></div>
        <nav aria-label={zh ? "页脚导航" : "Footer navigation"} className="flex flex-wrap content-start gap-x-6 gap-y-4 text-sm">
          {[[ "/about",zh?"关于与编辑政策":"About & editorial policy"],["/collaborate",zh?"合作与联系":"Collaboration & contact"],["/tools",zh?"工具（英文）":"Tools"],["/privacy",zh?"隐私（英文）":"Privacy"],["/terms",zh?"使用条款（英文）":"Terms"],[newsletterHref,zh?"订阅":"Newsletter"],["/rss.xml","RSS"]].map(([href,label])=><a className="hover:underline" key={href} href={href}>{label}</a>)}
          <AnalyticsConsent zh={zh} />
        </nav>
      </div>
    </footer>
  </>;
}
