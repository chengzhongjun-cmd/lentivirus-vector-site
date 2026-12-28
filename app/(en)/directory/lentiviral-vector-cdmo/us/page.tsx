import { Breadcrumbs } from "@/components/SeoMarkup";
import Link from "next/link";
import Directory from "../Directory";
import RegionNav from "../RegionNav";
import { DirectoryItemList } from "../DirectorySeo";
import data from "@/lib/cdmo-directory.json";

export const metadata = {
  title: "U.S. Lentiviral Vector CDMO Directory | LentivirusVector.com",
  description: "Explore U.S. lentiviral vector CDMOs by state, with source links, evidence of manufacturing activity and separate institutional listings.",
  alternates: { canonical: "/directory/lentiviral-vector-cdmo/us" },
};

export default function Page() {
  return <main className="mx-auto max-w-7xl px-5 py-10 text-slate-900 md:py-14">
    <Breadcrumbs items={[{"name": "LVV supplier directory", "path": "/directory/suppliers"}, {"name": "CDMO Directory", "path": "/directory/lentiviral-vector-cdmo"}, {"name": "United States", "path": "/directory/lentiviral-vector-cdmo/us"}]} />
    <DirectoryItemList region="United States"/>
    <RegionNav region="us" />
    <p className="text-xs font-bold uppercase tracking-widest text-teal-800">Industry directory · Reviewed <time dateTime={data.as_of}>December 21, 2026</time></p>
    <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">U.S. lentiviral vector CDMO directory</h1>
    <p className="mt-5 max-w-4xl text-lg leading-8 text-slate-700">Public disclosures associate 19 organizations with lentiviral vector (LVV) services or experience at U.S. sites. For four, the evidence covers team experience, announced plans or technology transfer. Current production and availability have not been independently confirmed. <Link href="/terms#editorial-methodology" className="underline">Editorial methodology</Link>.</p>
    <a className="mt-5 inline-block font-semibold text-teal-800 underline underline-offset-4" href="/intelligence">Explore organization profiles and directory changes →</a>
    <div><Link href="/tools/cdmo-scorecard" className="mt-3 inline-block font-semibold text-teal-800 underline underline-offset-4">Compare up to five CDMOs using the selection scorecard →</Link></div>
    <details className="my-6 max-w-4xl rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6">
      <summary className="cursor-pointer font-semibold text-teal-900">How we reviewed the {data.records.length} organizations</summary>
      <p className="mt-3">{data.scope}</p><p className="mt-2">{data.method}</p>
      <p className="mt-2">Academic centers appear separately, including those that work with industry. This directory is a dated snapshot and may omit providers.</p>
    </details>
    <Directory />
    <aside className="mt-8 rounded-xl border border-teal-200 bg-teal-50 p-5 sm:p-6">
      <h2 className="text-xl font-bold text-teal-950">Update your organization’s listing</h2>
      <p className="mt-2 max-w-2xl leading-6 text-slate-700">Are you a CDMO or technology provider? Share public evidence about your manufacturing capabilities or suggest a correction to the directory.</p>
      <Link className="mt-4 inline-block rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900" href="/collaborate?type=directory">Submit a directory update →</Link>
    </aside>
  </main>;
}
