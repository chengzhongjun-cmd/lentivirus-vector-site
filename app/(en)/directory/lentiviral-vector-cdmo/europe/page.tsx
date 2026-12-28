import { Breadcrumbs } from "@/components/SeoMarkup";
import Link from "next/link";
import type { Metadata } from "next";
import data from "@/lib/cdmo-directory-europe.json";
import RegionNav from "../RegionNav";
import { DirectoryItemList } from "../DirectorySeo";
import EuropeDirectory from "./EuropeDirectory";

const path = "/directory/lentiviral-vector-cdmo/europe";
export const metadata: Metadata = {
  title: "Europe & UK Lentiviral Vector CDMO Directory | GMP LVV Manufacturing",
  description: "Compare European and UK lentiviral vector CDMOs, GMP manufacturing sites, reported scale, public evidence, institutional facilities and records requiring further review. Search, filter and export CSV.",
  alternates: { canonical: path },
};

export default function Page() {
  const groups = [
    { status: "listed", label: "Documented providers" },
    { status: "emerging", label: "Emerging providers" },
    { status: "institutional", label: "Institutional / nonprofit" },
    { status: "watchlist", label: "Historical / further review" },
  ];
  const core = data.records.filter(r => ["listed", "emerging"].includes(r.status));
  const countries = data.scope.filter(c => core.some(r => r.countries.includes(c)));
  return <main className="mx-auto max-w-7xl px-5 py-10 text-slate-900 md:py-14">
    <Breadcrumbs items={[{"name": "LVV supplier directory", "path": "/directory/suppliers"}, {"name": "CDMO Directory", "path": "/directory/lentiviral-vector-cdmo"}, {"name": "Europe & UK", "path": "/directory/lentiviral-vector-cdmo/europe"}]} />
    <DirectoryItemList region="Europe & UK"/>
    <RegionNav region="europe" />
    <p className="text-xs font-bold uppercase tracking-widest text-teal-800">Industry directory · Reviewed <time dateTime={data.as_of}>December 25, 2026</time></p>
    <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Europe &amp; UK lentiviral vector CDMO directory</h1>
    <p className="mt-5 max-w-4xl text-lg leading-8 text-slate-700">Explore lentiviral vector (LVV) contract manufacturing in the United Kingdom and continental Europe, including Switzerland. Compare documented GMP offerings, emerging facilities, and public or nonprofit manufacturing services.</p>
    <div className="my-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {groups.map(g => <div key={g.status} className="rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-sm font-semibold text-slate-600">{g.label}</p>
        <p className="mt-1 text-3xl font-bold text-teal-900">{data.records.filter(r=>r.status===g.status).length}</p>
      </div>)}
    </div>
    <p className="text-sm leading-6 text-slate-700"><strong>Publicly documented regional footprint:</strong> {countries.map(c => c + " (" + core.filter(r=>r.countries.includes(c)).length + ")").join(" · ")}. OXB operates in both the UK and France and is counted only once in the total.</p>
    <details className="my-6 max-w-4xl rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6">
      <summary className="cursor-pointer font-semibold text-teal-900">How we reviewed {data.records.length} organizations</summary>
      <p className="mt-3">{data.methodology}</p>
      <p className="mt-2">Contact providers directly for current license scope, audit status, site-specific batch capacity, lead times, tLVV experience and regulatory requirements. Countries without an identified provider are not necessarily without capacity.</p>
    </details>
    <p className="my-4 text-sm"><Link href="/directory/lentiviral-vector-cdmo#cdmo-results" className="font-semibold text-teal-800 underline">Compare all regions by LVV platform, bioreactor scale, GMP stage and integrated services →</Link></p>
    <EuropeDirectory />
    <aside className="mt-8 rounded-xl border border-teal-200 bg-teal-50 p-5 sm:p-6">
      <h2 className="text-xl font-bold text-teal-950">Update your organization’s listing</h2>
      <p className="mt-2 max-w-2xl leading-6 text-slate-700">Share public evidence of your LVV manufacturing capabilities or suggest a correction to this directory.</p>
      <Link className="mt-4 inline-block rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900" href="/collaborate?type=directory">Submit a directory update →</Link>
    </aside>
  </main>;
}
