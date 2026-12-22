import { SITE } from "@/lib/editorial";
import type { Metadata } from "next";
import PublicationChrome from "@/components/PublicationChrome";
import "../globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "LentivirusVector.com | LVV Manufacturing, CMC & In Vivo CAR-T",
  description: "Independent technical analysis of lentiviral vector manufacturing, CMC, technology transfer and in vivo CAR-T.",
};
export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en" className="h-full antialiased"><body className="min-h-full flex flex-col"><PublicationChrome lang="en">{children}</PublicationChrome></body></html>;
}
