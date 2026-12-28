import Link from "next/link";
import { Breadcrumbs } from "@/components/SeoMarkup";
import ProcessSupplierDirectory from "@/components/ProcessSupplierDirectory";
import data from "@/lib/lvv-process-suppliers.json";

export default function ProcessSupplierPage({ direction }: { direction: "upstream" | "downstream" }) {
  const upstream = direction === "upstream";
  const title = upstream ? "LVV Upstream Suppliers" : "LVV Downstream Suppliers";
  const records = data[direction];
  const categories = [...new Set(records.map(r => r.category))];
  const path = "/directory/lvv-" + direction + "-suppliers";
  return <main className="mx-auto max-w-7xl px-5 py-10 text-slate-900 md:py-14">
    <Breadcrumbs items={[{name:"LVV supplier directory",path:"/directory/suppliers"},{name:title,path}]} />
    <p className="text-xs font-bold uppercase tracking-widest text-teal-800">Supplier directory · Reviewed <time dateTime={data.as_of}>December 25, 2026</time></p>
    <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">{title}</h1>
    <p className="mt-5 max-w-4xl text-lg leading-8 text-slate-700">{upstream ? "Find suppliers of cell culture media, transfection reagents, enhancers, feeds and supplements, bioreactors and cell retention systems for the lentiviral vector manufacturing supply chain." : "Find suppliers of chromatography membranes, clarification filters, continuous centrifuges, nucleases, affinity media, polishing columns, TFF membranes, systems and controllers, and sterilizing filters for the lentiviral vector manufacturing supply chain."}</p>
    <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {[[records.length,"Product records"],[new Set(records.map(r=>r.supplier)).size,"Supplier names"],[categories.length,"Product categories"],[records.filter(r=>r.scope==="LVV-specific").length,"LVV-specific listings"]].map(([n,label])=><div key={label} className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-sm font-semibold text-slate-600">{label}</p><p className="mt-1 text-3xl font-bold text-teal-900">{n}</p></div>)}
    </div>
    <p className="mt-4 text-sm leading-6 text-slate-700">{["US","Europe & UK","Asia"].map(r=>(r==="US"?"United States":r)+" ("+records.filter(x=>x.region===r).length+")").join(" · ")}</p>
    <details className="my-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6">
      <summary className="cursor-pointer font-semibold text-teal-900">Evidence, regional labels and quality methodology</summary>
      <p className="mt-3">One record represents a supplier product or product family, not a distinct legal entity or a manufacturing site. Country and region describe the supplier or brand origin, not manufacturing location or regional availability.</p>
      <p className="mt-2"><strong>LVV-specific</strong> denotes supplier-reported LVV application; <strong>General bioprocess</strong> denotes a relevant product without explicit LVV-specific evidence in the cited source; <strong>Research / adjacent</strong> denotes development or adjacent offerings without established clinical manufacturing suitability.</p>
      <p className="mt-2">Public quality designations are supplier-reported, not independent qualification. Confirm exact SKU, manufacturing site, quality documentation, intended application and qualification requirements directly with the supplier. Equipment is not inherently GMP-certified. Listings are non-exhaustive and do not imply interchangeable products or endorsed performance.</p>
    </details>
    <ProcessSupplierDirectory records={records} direction={direction} reviewed={data.as_of}/>
    <aside className="mt-8 rounded-xl border border-teal-200 bg-teal-50 p-5 sm:p-6">
      <h2 className="text-xl font-bold text-teal-950">Suggest a supplier or correction</h2>
      <p className="mt-2 text-slate-700">Share public product documentation or supplier evidence for review.</p>
      <div className="mt-4 flex flex-wrap gap-3"><Link href="/collaborate?type=directory" className="rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900">Submit a directory update</Link><Link href={"/directory/lvv-"+(upstream?"downstream":"upstream")+"-suppliers"} className="rounded-lg border border-teal-700 px-4 py-3 font-semibold text-teal-900 hover:bg-white">Browse {upstream?"downstream":"upstream"} suppliers →</Link></div>
    </aside>
  </main>;
}
