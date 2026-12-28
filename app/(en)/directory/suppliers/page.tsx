import { Breadcrumbs } from "@/components/SeoMarkup";
import Link from "next/link";
import type { Metadata } from "next";
import us from "@/lib/cdmo-directory.json";
import asia from "@/lib/cdmo-directory-asia.json";
import europe from "@/lib/cdmo-directory-europe.json";
import plasmid from "@/lib/plasmid-supplier-directory.json";
import processSuppliers from "@/lib/lvv-process-suppliers.json";

export const metadata: Metadata = {
  title: "LVV Manufacturing Supplier Directory | LentivirusVector.com",
  description: "Explore global lentiviral vector CDMOs, GMP plasmid DNA suppliers, and upstream and downstream suppliers. Search and filter by region, review public evidence and export supplier records.",
  alternates: { canonical: "/directory/suppliers" },
};

export default function Page() {
  const categories = [
    {href:"/directory/lentiviral-vector-cdmo",title:"LVV CDMOs",description:"Find lentiviral vector contract manufacturing partners and compare regional manufacturing capabilities, evidence classifications and reported scale.",count:us.records.length+asia.companies.length+asia.watchlist.length+europe.records.length},
    {href:"/directory/gmp-plasmid-dna-suppliers",title:"GMP plasmid DNA suppliers",description:"Find plasmid DNA manufacturing providers and review supplier-reported quality grades, production scale and catalog LVV plasmid availability.",count:plasmid.records.length},
    {href:"/directory/lvv-upstream-suppliers",title:"LVV Upstream Suppliers",description:"Cell culture media, transfection reagents, enhancers, feeds, supplements, bioreactors and cell retention systems.",count:processSuppliers.upstream.length,unit:"product records"},
    {href:"/directory/lvv-downstream-suppliers",title:"LVV Downstream Suppliers",description:"Chromatography membranes, clarification filters, continuous centrifuges, nucleases, affinity and polishing resins, TFF membranes, systems and controllers.",count:processSuppliers.downstream.length,unit:"product records"},
  ];
  return <main className="mx-auto max-w-7xl px-5 py-10 text-slate-900 md:py-14">
    <Breadcrumbs items={[{"name": "LVV supplier directory", "path": "/directory/suppliers"}]} />
    <h1 className="text-4xl font-bold tracking-tight md:text-5xl">LVV manufacturing supplier directory</h1>
    <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">Explore the lentiviral vector manufacturing supply chain across the United States, Asia, Europe and the UK. Choose a supplier category to search, filter and export records with public evidence.</p>
    <Link href="/value-chain" className="mt-6 inline-flex items-center rounded-lg border border-teal-700 px-4 py-3 font-semibold text-teal-900 hover:bg-teal-50">Explore the interactive LVV Value Chain Map →</Link>
    <div className="mt-8 grid gap-5 md:grid-cols-2">
      {categories.map(c=><Link key={c.href} href={c.href} className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-teal-700 sm:p-8">
        <h2 className="text-2xl font-bold text-teal-900">{c.title}</h2>
        <p className="mt-3 text-sm font-semibold text-slate-600">{c.count} {c.unit || "regional records"}</p>
        <p className="mt-3 grow leading-7 text-slate-700">{c.description}</p>
        <span className="mt-6 font-semibold text-teal-800 group-hover:underline">Browse directory →</span>
      </Link>)}
    </div>
    <p className="mt-6 max-w-4xl text-sm leading-6 text-slate-600">Records may include emerging, institutional, historical and further-review entries. A supplier can appear in multiple regions or categories. Public documentation is not independent GMP qualification. <Link href="/terms#editorial-methodology" className="underline">Editorial methodology</Link>.</p>
    <aside className="mt-8 rounded-xl border border-teal-200 bg-teal-50 p-5 sm:p-6">
      <h2 className="text-xl font-bold text-teal-950">Update a supplier listing</h2>
      <p className="mt-2 text-slate-700">Share public evidence of manufacturing capabilities or suggest a correction.</p>
      <Link href="/collaborate?type=directory" className="mt-4 inline-block rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900">Submit a directory update →</Link>
    </aside>
  </main>;
}
