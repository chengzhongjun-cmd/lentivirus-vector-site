import { Breadcrumbs } from "@/components/SeoMarkup";
import type { Metadata } from "next";
import Link from "next/link";
import Scorecard from "./Scorecard";

export const metadata: Metadata = {
  title: "LVV CDMO Selection Scorecard | Compare Up to 5 Manufacturers",
  description: "Compare up to five LVV CDMOs using weighted manufacturing, quality, capacity, cost, analytical and technology transfer criteria. Export your assessment as CSV.",
  alternates: { canonical: "/tools/cdmo-scorecard" },
};

export default function Page() {
  return <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
    <Breadcrumbs items={[{"name": "LVV manufacturing tools", "path": "/tools"}, {"name": "CDMO selection scorecard", "path": "/tools/cdmo-scorecard"}]} />
    <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">LVV CDMO selection scorecard</h1>
    <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">Compare two to five lentiviral vector manufacturing partners across ten technical, quality, operational and commercial criteria. Customize the weights and scores for your program.</p>
    <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950"><strong>Illustrative defaults:</strong> CDMO A–E are fictional profiles. Their ratings are examples only, not validated assessments of actual companies. Changing a company name clears its ratings and remaining fictional examples. Editing an example rating starts a user assessment, preserving subsequent ratings you enter. Enter project-specific evidence before scoring. User-entered scores are not independently verified by this website.</p>
    <Scorecard />
    <div className="mt-12 max-w-4xl space-y-9 leading-7 text-slate-700">
      <section><h2 className="mb-3 text-2xl font-bold text-slate-950">How to use the scorecard</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Define your project scope, intended manufacturing stage, scale, product-specific requirements and timeline.</li>
          <li>Select two to five candidates and enter their names. Research candidates in the <Link href="/directory/lentiviral-vector-cdmo" className="font-semibold text-teal-800 underline">LVV CDMO directory</Link>.</li>
          <li>Change each criterion weight according to its importance to the project. A total of 100% is recommended.</li>
          <li>Replace all illustrative ratings with evidence from questionnaires, comparable proposals, technical due diligence and quality audits. Do not treat an unknown capability as a verified score.</li>
          <li>Review the ranking and export the scorecard. Maintain a separate evidence record with dates, sources, assumptions and reviewer approvals.</li>
        </ol>
      </section>
      <section><h2 className="mb-3 text-2xl font-bold text-slate-950">Scoring methodology</h2>
        <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-semibold">Weighted score = 100 × Σ(score × weight) ÷ (5 × Σ weight)</p>
        <p className="mt-3">Each criterion is rated from 1 (documented failure to meet a project-specific criterion) to 5 (exceeds the project-specific requirement). Unknown evidence remains pending, not a score of 1. The maximum is 100; zero-weight criteria contribute nothing. Equal weighted totals share a rank. If all weights are zero, no score is calculated. The default weights sum to 100 and represent a suggested evaluation framework, not an industry benchmark.</p>
      </section>
      <section><h2 className="mb-3 text-2xl font-bold text-slate-950">Mandatory qualification gates</h2>
        <p className="mb-3">Before final selection, independently confirm the following project-specific requirements. A high score cannot compensate for an unmet or unresolved mandatory requirement.</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Appropriate cGMP manufacturing scope and acceptable quality audit results.</li>
          <li>Confirmed manufacturing slot, facility capacity and equipment compatibility.</li>
          <li>Appropriate biosafety, contamination controls, and supply-chain controls.</li>
          <li>Ability to meet product-specific quality attributes and release specifications.</li>
          <li>Acceptable quality agreement, intellectual property rights and commercial terms.</li>
        </ul>
        <p className="mt-3 text-sm text-slate-600">This is an editorial decision-support template, not a regulatory qualification, audit, public supplier rating or recommendation. <Link href="/terms#editorial-methodology" className="underline">Editorial methodology</Link>. Mandatory gates are not included in the numerical ranking; verify them separately.</p>
      </section>
      <section className="rounded-xl border border-teal-200 bg-teal-50 p-5"><h2 className="mb-3 text-lg font-semibold text-teal-950">Related resources</h2>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-teal-800">
          <Link href="/directory/lentiviral-vector-cdmo" className="underline">U.S. LVV CDMO directory</Link>
          <Link href="/tools/lvv-cogs-calculator" className="underline">LVV COGS calculator</Link>
          <Link href="/articles/how-to-select-a-lentiviral-vector-cdmo" className="underline">CDMO selection guide</Link>
          <Link href="/request-cdmo-shortlist" className="underline">Request a CDMO shortlist</Link>
          <Link href="/intelligence" className="underline">Corporate intelligence</Link>
          <Link href="/articles/lentiviral-vector-manufacturing" className="underline">LVV manufacturing guide</Link>
        </div>
      </section>
    </div>
  </main>;
}
