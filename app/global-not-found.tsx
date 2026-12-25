import Link from "next/link";
import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Page not found | LentivirusVector.com", robots: { index: false, follow: true } };
export default function GlobalNotFound() {
  return <html lang="en"><body><main className="mx-auto max-w-3xl px-6 py-16 text-slate-950">
    <Link href="/" className="font-bold text-teal-800" prefetch={false}>LentivirusVector.com</Link>
    <h1 className="mt-8 text-4xl font-bold">Page not found</h1>
    <p className="mt-4 text-lg text-slate-700">This page may have moved or the address may be incorrect. Find the resource you need:</p>
    <ul className="mt-6 space-y-4 font-semibold text-teal-800 underline">
      <li><Link href="/articles" prefetch={false}>Technical articles by topic</Link></li>
      <li><Link href="/#blog" prefetch={false}>Search articles</Link></li>
      <li><Link href="/directory/suppliers" prefetch={false}>LVV supplier directory</Link></li>
      <li><Link href="/tools" prefetch={false}>Manufacturing tools</Link></li>
      <li><Link href="/glossary" prefetch={false}>Technical glossary</Link></li>
      <li><Link href="/tracker" prefetch={false}>In vivo CAR-T clinical tracker</Link></li>
      <li><Link href="/zh" prefetch={false}>中文首页</Link></li>
    </ul>
  </main></body></html>;
}
