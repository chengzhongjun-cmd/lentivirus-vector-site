import type { Metadata } from "next";
import Link from "next/link";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title:"Lentiviral Vector COGS Calculator | Manufacturing Cost per Dose",
  description:"Estimate lentiviral vector cost per dose and billion transducing units using your harvest volume, functional titer, DSP recovery, release probability and manufacturing cost. Includes methods and published references.",
  alternates:{canonical:"/tools/lvv-cogs-calculator"},
};

const formulas = [
  ["Harvested TU", "Harvest volume (L) × 1,000 × functional titer (TU/mL)"],
  ["Usable TU on successful release", "Harvested TU × DSP recovery fraction × additional retention fraction"],
  ["Complete doses per released batch", "Floor(usable TU ÷ vector requirement per dose)"],
  ["Expected usable TU per attempt", "Usable TU × release success probability p"],
  ["Expected complete doses per attempt", "Complete doses × p"],
  ["Expected expenditure per attempt", "Successful batch cost × p + failed batch cost × (1 − p)"],
  ["Risk-adjusted cost per dose", "Expected expenditure ÷ expected complete doses"],
  ["Cost per billion usable TU", "Expected expenditure ÷ expected usable TU × 10⁹"],
];

export default function Page() {
  return <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-600"><Link href="/tools" className="font-semibold text-teal-800 hover:underline">Tools</Link> <span aria-hidden="true"> / </span> LVV COGS calculator</nav>
    <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">Lentiviral vector manufacturing cost calculator</h1>
    <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">Estimate cost per complete dose and cost per billion functional transducing units (TU) using your own measured manufacturing data and economic assumptions. Designed for LVV manufacturing and CMC budgeting.</p>
    <Calculator/>
    <div className="mt-12 max-w-4xl space-y-9 leading-7 text-slate-700">
      <section aria-labelledby="instructions"><h2 id="instructions" className="mb-4 text-2xl font-bold text-slate-950">How to use the calculator</h2>
        <ol className="list-decimal space-y-3 pl-6">
          <li><strong>Enter your harvest data:</strong> measured total volume in liters and a representative functional titer in TU/mL. For multiple pools, use their total volume and volume-weighted functional titer; use comparable assay methods.</li>
          <li><strong>Enter recorded downstream recovery:</strong> use cumulative functional recovery from harvest to the specified downstream endpoint. Include an additional retention factor only for losses excluded from that value, such as filling or inventory losses.</li>
          <li><strong>Enter the vector requirement per treatment:</strong> use your product-specific qualified vector requirement, including any necessary overage not counted elsewhere. The prefilled ex vivo model assumption is not an in vivo clinical dose recommendation.</li>
          <li><strong>Enter observed release success:</strong> use the fraction of attempted batches that successfully release within the same accounting scope. Enter a cost factor for failed attempts that reflects your own data.</li>
          <li><strong>Enter the batch cost:</strong> use allocated raw materials, consumables, manufacturing labor, quality testing, facility and relevant indirect costs, as appropriate to the accounting definition. Do not double count costs. A CDMO quote can be entered instead, but results then reflect procurement spend rather than internal COGS.</li>
          <li><strong>Review results:</strong> complete doses are rounded down per successful batch. Expected outputs can be fractional because they describe the long-run average across attempts. Record your inputs and source dates when reporting the estimate.</li>
        </ol>
      </section>
      <section aria-labelledby="method"><h2 id="method" className="mb-4 text-2xl font-bold text-slate-950">Calculation methodology</h2>
        <p className="mb-4">Enter percentages on a 0–100 scale; the calculation converts them to fractions. Functional recovery is not the same as physical particle recovery. The release rate is applied once to expected output.</p>
        <div className="overflow-x-auto rounded-xl border border-slate-200"><table className="w-full border-collapse text-left text-sm"><thead className="bg-slate-100"><tr><th scope="col" className="p-3">Metric</th><th scope="col" className="p-3">Formula</th></tr></thead><tbody>{formulas.map(([a,b])=><tr key={a} className="border-t border-slate-200"><th scope="row" className="p-3 font-semibold">{a}</th><td className="p-3">{b}</td></tr>)}</tbody></table></div>
      </section>
      <section aria-labelledby="validation"><h2 id="validation" className="mb-4 text-2xl font-bold text-slate-950">Evidence and assumptions</h2>
        <p>The study by Triantafyllou and colleagues (2024) modeled a median operating expenditure of $835,000 per vector batch and median vector production cost of $3,400 per modeled ex vivo dose. Its assumed vector requirement was 2 billion TU per dose. These are published simulation values, not audited commercial cost data or default process performance. [1]</p>
        <p className="mt-3">As context, the 2025 ASGCT–FDA liaison presentation disclosed GMP LVV lot proposals of $0.9–3.1 million for an ART-SCID program. That is scoped vendor pricing, not a universal batch cost or a comparable cost per TU. [3]</p>
        <p className="mt-3">The harvest inputs, DSP recovery and release success are intentionally blank. Additional retention and failed-batch expenditure are initialized at 100% purely as explicit modeling assumptions, not validated industry data. Change them using observed data.</p>
      </section>
      <section aria-labelledby="limitations"><h2 id="limitations" className="mb-4 text-2xl font-bold text-slate-950">Interpretation and limitations</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>The model is a deterministic accounting calculation, not a validated prediction of manufacturing performance, clinical dose or regulatory release.</li>
          <li>It assumes successful batches have the same cost and output and failed batches contribute no usable output. It does not model partial failures, variable batch costs, inventory pooling, correlations, capacity or demand.</li>
          <li>Cost per billion TU uses all usable output; cost per complete dose accounts for leftover units under the assumed batch-level rounding convention.</li>
          <li>Only compare quantities measured using appropriate, comparable functional potency assays. Do not substitute genome copies or particle counts for TU.</li>
          <li>These estimates do not include final cellular therapy costs or downstream commercial and clinical expenses unless deliberately captured in the chosen accounting scope.</li>
        </ul>
      </section>
      <section aria-labelledby="references"><h2 id="references" className="mb-4 text-2xl font-bold text-slate-950">References</h2>
        <ol className="list-decimal space-y-3 pl-6 text-sm leading-6">
          <li>Triantafyllou N, Sarkis M, Krassakopoulou A, et al. Uncertainty quantification for gene delivery methods: A roadmap for pDNA manufacturing from phase I clinical trials to commercialization. <em>Biotechnology Journal.</em> 2024;19:e2300103. <a className="font-medium text-teal-800 underline" href="https://doi.org/10.1002/biot.202300103">DOI: 10.1002/biot.202300103</a>.</li>
          <li>Comisel R-M, Kara B, Fiesser FH, Farid SS. Lentiviral vector bioprocess economics for cell and gene therapy commercialization. <em>Biochemical Engineering Journal.</em> 2021;167:107868. <a className="font-medium text-teal-800 underline" href="https://doi.org/10.1016/j.bej.2020.107868">DOI: 10.1016/j.bej.2020.107868</a>.</li>
          <li>ASGCT–FDA liaison meeting presentation, 2025, slide 33. Commercial challenges with critical starting materials. <a className="font-medium text-teal-800 underline" href="https://www.asgct.org/uploads/files/general/ASGCT-FDA-2025-Liaison-Meeting-Presentation-Slides-WEBSITE-Manufacturing.pdf">Presentation PDF</a>.</li>
          <li>FDA. Chemistry, Manufacturing, and Control (CMC) Information for Human Gene Therapy Investigational New Drug Applications (INDs). January 2020. <a className="font-medium text-teal-800 underline" href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/chemistry-manufacturing-and-control-cmc-information-human-gene-therapy-investigational-new-drug">Guidance</a>.</li>
        </ol>
        <p className="mt-4 text-sm text-slate-600">Prepared by the LentivirusVector.com editorial team. Educational and budgeting purposes only; not a quotation, manufacturing recommendation or clinical guidance.</p>
      </section>
      <section className="rounded-xl border border-teal-200 bg-teal-50 p-5"><h2 className="mb-3 text-lg font-semibold text-teal-950">Related resources</h2><div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-teal-800">{[["/articles/lentiviral-vector-manufacturing","LVV manufacturing guide"],["/articles/lvv-downstream-purification-platforms","Downstream purification"],["/directory/lentiviral-vector-cdmo","CDMO directory"],["/glossary","Technical glossary"]].map(([href,label])=><Link key={href} href={href} className="underline">{label}</Link>)}</div></section>
    </div>
  </main>;
}
