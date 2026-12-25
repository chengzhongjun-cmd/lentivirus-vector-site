import { Breadcrumbs } from "@/components/SeoMarkup";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:"LVV Manufacturing Tools & Calculators | LentivirusVector.com",
  description:"Interactive lentiviral vector manufacturing cost calculators, CDMO selection scorecards, technical checklists and resources for CGT CMC professionals.",
  alternates:{canonical:"/tools"},
};

export default function Page() {
  return <main className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
    <Breadcrumbs items={[{"name": "LVV manufacturing tools", "path": "/tools"}]} />
    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Manufacturing tools</h1>
    <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">Interactive calculators and practical resources for lentiviral vector manufacturing, CMC and technology transfer.</p>
    <section className="mt-10 grid gap-5 md:grid-cols-2">
      <Link href="/tools/lvv-cogs-calculator" className="group rounded-2xl border border-teal-200 bg-teal-50 p-7 transition-colors hover:border-teal-700">
        <p className="text-sm font-medium text-teal-800">Interactive calculator</p>
        <h2 className="mt-3 text-2xl font-bold text-slate-950">LVV COGS calculator</h2>
        <p className="mt-3 leading-7 text-slate-700">Estimate risk-adjusted cost per dose and cost per billion TU from your harvest data, functional recovery, release performance and batch expenditure.</p>
        <p className="mt-6 font-semibold text-teal-800 group-hover:underline">Open calculator →</p>
      </Link>
      <Link href="/tools/cdmo-scorecard" className="group rounded-2xl border border-teal-200 bg-teal-50 p-7 transition-colors hover:border-teal-700">
        <p className="text-sm font-medium text-teal-800">Interactive decision tool</p>
        <h2 className="mt-3 text-2xl font-bold text-slate-950">LVV CDMO selection scorecard</h2>
        <p className="mt-3 leading-7 text-slate-700">Compare up to five manufacturing partners using ten editable weighted criteria, automatic rankings and CSV export.</p>
        <p className="mt-6 font-semibold text-teal-800 group-hover:underline">Open scorecard →</p>
      </Link>
      <div className="rounded-2xl border border-slate-200 bg-white p-7">
        <p className="text-sm font-medium text-slate-600">Downloadable checklist</p>
        <h2 className="mt-3 text-2xl font-bold">LVV technology transfer checklist</h2>
        <p className="mt-3 leading-7 text-slate-700">Review process documentation, receiving-site readiness, analytical transfer and governance.</p>
        <a href="/toolkit/lvv-tech-transfer-checklist.csv" download className="mt-6 inline-block font-semibold text-teal-800 underline">Download CSV checklist</a>
      </div>
      <Link href="/#toolbox" className="rounded-2xl border border-slate-200 bg-white p-7 hover:border-teal-700">
        <h2 className="text-2xl font-bold">Additional technical templates</h2>
        <p className="mt-3 leading-7 text-slate-700">Explore CDMO evaluation, risk assessment, characterization and other existing toolbox previews.</p>
        <p className="mt-6 font-semibold text-teal-800 underline">Browse the toolbox</p>
      </Link>
    </section>
  </main>;
}
