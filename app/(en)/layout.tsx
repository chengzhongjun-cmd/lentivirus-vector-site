import { SITE } from "@/lib/editorial";
import type { Metadata } from "next";
import { SiteSchema } from "@/components/SeoMarkup";
import PublicationChrome from "@/components/PublicationChrome";
import "../globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Lentiviral Vector Manufacturing, CMC & In Vivo CAR-T | LentivirusVector.com",
  description: "Independent lentiviral vector manufacturing and CMC analysis, in vivo CAR-T clinical tracker, global CDMO and plasmid supplier directories and practical tools.",
};
export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en" className="h-full antialiased"><body className="min-h-full flex flex-col"><SiteSchema/><PublicationChrome lang="en">{children}</PublicationChrome></body></html>;
}
