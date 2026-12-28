import { Breadcrumbs } from "@/components/SeoMarkup";
import Link from "next/link";
import type { Metadata } from "next";
import data from "@/lib/plasmid-supplier-directory.json";
import PlasmidDirectory from "./PlasmidDirectory";

const path = "/directory/gmp-plasmid-dna-suppliers";
export const metadata: Metadata = {
  title: "GMP Plasmid DNA Suppliers | Global Directory",
  description: "Find GMP plasmid DNA suppliers for LVV and cell and gene therapy. Compare reported scale, quality grades, locations and public evidence. Filter and export CSV.",
  alternates: { canonical: path },
};

export default function Page() {
  const groups = [
    ["documented", "Documented GMP offerings"],
    ["emerging", "Emerging providers"],
    ["institutional", "Institutional suppliers"],
    ["watchlist", "Historical / further review"],
  ];
  return <main className="mx-auto max-w-7xl px-5 py-10 text-slate-900 md:py-14">
    <Breadcrumbs items={[{"name": "LVV supplier directory", "path": "/directory/suppliers"}, {"name": "GMP plasmid DNA suppliers", "path": "/directory/gmp-plasmid-dna-suppliers"}]} />
    <nav aria-label="Related directories" className="mb-6 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
      <Link href="/directory/suppliers" className="text-sm font-semibold text-teal-800 hover:underline">Suppliers</Link>
      <span aria-hidden="true" className="text-slate-400">/</span>
      <Link href="/directory/lentiviral-vector-cdmo" className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-teal-800 hover:bg-teal-50">LVV CDMO directory</Link>
      <Link href={path} aria-current="page" className="rounded-lg border border-teal-800 bg-teal-800 px-4 py-2.5 text-sm font-semibold text-white">GMP plasmid DNA suppliers</Link>
    </nav>
    <p className="text-xs font-bold uppercase tracking-widest text-teal-800">Supplier directory · Reviewed <time dateTime={data.as_of}>December 25, 2026</time></p>
    <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Global GMP plasmid DNA supplier directory</h1>
    <p className="mt-5 max-w-4xl text-lg leading-8 text-slate-700">Compare plasmid DNA manufacturing providers across the United States, Asia, Europe and the UK. Review supplier-reported quality grades, production scale and catalog lentiviral vector plasmids alongside supporting public evidence.</p>
    <div className="my-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {groups.map(([status,label]) => <div key={status} className="rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-sm font-semibold text-slate-600">{label}</p>
        <p className="mt-1 text-3xl font-bold text-teal-900">{data.records.filter(r => r.status === status).length}</p>
      </div>)}
    </div>
    <p className="text-sm leading-6 text-slate-700"><strong>{data.records.length} regional supplier records:</strong> {["US","Asia","Europe & UK"].map(region => (region === "US" ? "United States" : region) + " (" + data.records.filter(r => r.region === region).length + ")").join(" · ")}. A global supplier may appear in more than one region.</p>
    <details className="my-6 max-w-4xl rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6">
      <summary className="cursor-pointer font-semibold text-teal-900">Review methodology and grade distinctions</summary>
      <p className="mt-3">{data.methodology}</p>
      <p className="mt-2">GMP, GMP-source, high-quality and research-grade plasmids are not interchangeable. Verify the exact product and site, intended use, release specifications, quality agreement and regulatory documentation directly with the supplier. Catalog or group-level availability does not establish local GMP manufacture.</p>
    </details>
    <PlasmidDirectory />
    <aside className="mt-8 rounded-xl border border-teal-200 bg-teal-50 p-5 sm:p-6">
      <h2 className="text-xl font-bold text-teal-950">Update your supplier listing</h2>
      <p className="mt-2 max-w-2xl leading-6 text-slate-700">Share public evidence of GMP plasmid DNA manufacturing capabilities or suggest a correction.</p>
      <Link className="mt-4 inline-block rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900" href="/collaborate?type=directory">Submit a directory update →</Link>
    </aside>
  </main>;
}
