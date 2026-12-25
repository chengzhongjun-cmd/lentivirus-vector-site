import { Breadcrumbs } from "@/components/SeoMarkup";
import type { Metadata } from "next";
import Link from "next/link";
import us from "@/lib/cdmo-directory.json";
import asia from "@/lib/cdmo-directory-asia.json";
import europe from "@/lib/cdmo-directory-europe.json";
import RegionNav from "./RegionNav";
import GlobalDirectory from "./GlobalDirectory";

export const metadata: Metadata = {
  title: "Lentiviral Vector CDMO Directory | US, Asia, Europe & UK",
  description: "Search lentiviral vector CDMOs by region. Explore US, China, Taiwan, South Korea, Europe and UK manufacturing providers, public evidence, regional details and CSV export.",
  alternates: { canonical: "/directory/lentiviral-vector-cdmo" },
};
const base="/directory/lentiviral-vector-cdmo";

export default function Page() {
  const regions=[
    {label:"United States",href:base+"/us",count:us.records.filter(r=>r.category==="Site").length,detail:"Commercial site records"},
    {label:"Asia",href:base+"/asia",count:asia.companies.length,detail:"Documented and emerging"},
    {label:"Europe & UK",href:base+"/europe",count:europe.records.filter(r=>["listed","emerging"].includes(r.status)).length,detail:"Documented and emerging"},
  ];
  return <main className="mx-auto max-w-7xl px-5 py-10 text-slate-900 md:py-14">
    <Breadcrumbs items={[{"name": "LVV supplier directory", "path": "/directory/suppliers"}, {"name": "Global LVV CDMO directory", "path": "/directory/lentiviral-vector-cdmo"}]} />
    <RegionNav region="all" />
    <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Lentiviral vector CDMO directory</h1>
    <p className="mt-5 max-w-4xl text-lg leading-8 text-slate-700">Find lentiviral vector (LVV) contract manufacturing providers across the United States, East Asia, Europe and the UK. Select a region for detailed local filters or search all regions below.</p>
    <div className="my-6 grid gap-3 sm:grid-cols-3">{regions.map(r=><Link key={r.href} href={r.href} className="rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-700">
      <p className="font-semibold text-teal-900">{r.label} →</p><p className="mt-1 text-3xl font-bold text-teal-900">{r.count}</p><p className="mt-1 text-sm text-slate-600">{r.detail}</p>
    </Link>)}</div>
    <p className="mb-4 text-sm leading-6 text-slate-600">Regional records are not unique corporate parents. Evidence definitions differ by region: U.S. commercial records include some announcements and historical team or technology-transfer evidence; documented and emerging listings elsewhere are not independently qualified. Review local pages for scope, methodology and evidence.</p>
    <div className="mb-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold"><Link href="/intelligence" className="text-teal-800 underline">Explore company profiles</Link><Link href="/tools/cdmo-scorecard" className="text-teal-800 underline">Compare CDMOs using the scorecard</Link></div>
    <GlobalDirectory />
    <aside className="mt-8 rounded-xl border border-teal-200 bg-teal-50 p-5 sm:p-6"><h2 className="text-xl font-bold text-teal-950">Update your organization’s listing</h2><p className="mt-2 text-slate-700">Share public evidence of manufacturing capabilities or suggest a correction.</p><Link href="/collaborate?type=directory" className="mt-4 inline-block rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900">Submit a directory update →</Link></aside>
  </main>;
}
