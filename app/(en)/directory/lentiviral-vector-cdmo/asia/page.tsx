import { Breadcrumbs } from "@/components/SeoMarkup";
import Link from "next/link";
import type { Metadata } from "next";
import data from "@/lib/cdmo-directory-asia.json";
import RegionNav from "../RegionNav";
import { DirectoryItemList } from "../DirectorySeo";
import AsiaDirectory from "./AsiaDirectory";

const path = "/directory/lentiviral-vector-cdmo/asia";
export const metadata: Metadata = {
  title: "Asia Lentiviral Vector CDMO Directory | China, Taiwan & South Korea",
  description: "Compare lentiviral vector CDMO providers in China, Taiwan and South Korea, with reported manufacturing scale, GMP evidence, source links and CSV export.",
  alternates: { canonical: path },
};

export default function Page() {
  const listed = data.companies.filter(c => c.status === "listed").length;
  const emerging = data.companies.length - listed;
  return <main className="mx-auto max-w-7xl px-5 py-10 text-slate-900 md:py-14">
    <Breadcrumbs items={[{"name": "LVV supplier directory", "path": "/directory/suppliers"}, {"name": "CDMO Directory", "path": "/directory/lentiviral-vector-cdmo"}, {"name": "Asia", "path": "/directory/lentiviral-vector-cdmo/asia"}]} />
    <DirectoryItemList region="Asia"/>
    <RegionNav region="asia" />
    <p className="text-xs font-bold uppercase tracking-widest text-teal-800">Industry directory · Reviewed <time dateTime={data.as_of}>December 24, 2026</time></p>
    <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Asia lentiviral vector CDMO directory</h1>
    <p className="mt-5 max-w-4xl text-lg leading-8 text-slate-700">Explore third-party lentiviral vector (LVV) manufacturing providers in mainland China, Taiwan and South Korea. Listings distinguish documented GMP services from emerging facilities and candidates that still require verification.</p>
    <div className="my-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
      {data.scope.map(region => <div key={region} className="rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-sm font-semibold text-slate-600">{region === "China mainland" ? "Mainland China" : region}</p>
        <p className="mt-1 text-3xl font-bold text-teal-900">{data.companies.filter(c => c.region === region).length}</p>
        <p className="mt-1 text-xs text-slate-600">Listed and emerging providers</p>
      </div>)}
    </div>
    <details className="my-6 max-w-4xl rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6">
      <summary className="cursor-pointer font-semibold text-teal-900">How we reviewed {data.companies.length + data.watchlist.length} organizations</summary>
      <p className="mt-3">{listed} documented providers, {emerging} emerging provider and {data.watchlist.length} historical / further-review entries.</p>
      <p className="mt-2">{data.methodology}</p>
      <p className="mt-2">The scope is East Asia; other Asian markets are not covered in this edition. Contact suppliers directly for audit status, site-specific batch capacity, delivery timelines and regulatory requirements.</p>
    </details>
    <p className="my-4 text-sm"><Link href="/directory/lentiviral-vector-cdmo#cdmo-results" className="font-semibold text-teal-800 underline">Compare all regions by LVV platform, bioreactor scale, GMP stage and integrated services →</Link></p>
    <AsiaDirectory />
    <aside className="mt-8 rounded-xl border border-teal-200 bg-teal-50 p-5 sm:p-6">
      <h2 className="text-xl font-bold text-teal-950">Update your organization’s listing</h2>
      <p className="mt-2 max-w-2xl leading-6 text-slate-700">Share public evidence of your LVV manufacturing capabilities or suggest a correction to this directory.</p>
      <Link className="mt-4 inline-block rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900" href="/collaborate?type=directory">Submit a directory update →</Link>
    </aside>
  </main>;
}
