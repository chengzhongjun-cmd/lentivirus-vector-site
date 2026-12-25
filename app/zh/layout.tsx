import { SITE } from "@/lib/editorial";
import type { Metadata } from "next";
import { SiteSchema } from "@/components/SeoMarkup";
import PublicationChrome from "@/components/PublicationChrome";
import "../globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "慢病毒载体 | 体内 CAR-T 与 CMC | LentivirusVector.com",
  description: "慢病毒载体制造、技术转移、CMC 与体内 CAR-T 的独立技术分析。",
};
export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="zh-CN" className="h-full antialiased"><body className="min-h-full flex flex-col"><SiteSchema/><PublicationChrome lang="zh">{children}</PublicationChrome></body></html>;
}
