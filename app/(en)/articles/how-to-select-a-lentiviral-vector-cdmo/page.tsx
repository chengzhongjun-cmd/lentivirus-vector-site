import Link from "next/link";
import { articleMetadata } from "@/lib/search-content";
import { ArticleSeo } from "@/components/SeoMarkup";
import { ArticleIntro, ArticleEnd } from "@/components/ArticleExtras";
import { criteria } from "@/lib/cdmo-scorecard";
import Scorecard from "../../tools/cdmo-scorecard/Scorecard";

const slug = "how-to-select-a-lentiviral-vector-cdmo";
const directory = "/directory/lentiviral-vector-cdmo";
const sections = [
  {id:"requirements",title:"Define lifecycle requirements"},
  {id:"technical-fit",title:"Evaluate LVV-specific experience"},
  {id:"gmp",title:"Assess GMP and regulatory readiness"},
  {id:"transfer",title:"Review technology transfer and IP"},
  {id:"economics",title:"Compare total manufacturing economics"},
  {id:"capacity",title:"Verify capacity and supply reliability"},
  {id:"cdmo-selection-scorecard",title:"Compare CDMOs with the scorecard"},
  {id:"workflow",title:"Follow a structured selection workflow"},
  {id:"shortlist",title:"Request a customized shortlist"},
  {id:"faq",title:"Frequently asked questions"},
];
const heading = "scroll-mt-28 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl";
const link = "font-semibold text-teal-800 underline underline-offset-4";
const list = "list-disc space-y-2 pl-6";
const section = "space-y-4";
const tableRows = [
  ["Development stage","Preclinical, early clinical, pivotal or commercial"],
  ["Therapeutic modality","Ex vivo cell therapy, in vivo cell therapy or gene therapy"],
  ["Platform fit","Adherent or suspension; existing process versus vendor platform"],
  ["Service scope","Development, GMP manufacturing, analytical testing, fill-finish and supply"],
  ["Markets and schedule","Regulatory jurisdictions, transfer, release and filing milestones"],
  ["Lifecycle supply","Demand, capacity reservations, second-source options and IP portability"],
];
const costRows = [
  ["Technology transfer","Documentation, gap assessment and receiving-site modifications"],
  ["Development","Engineering work and additional characterization included or excluded"],
  ["Material supply","GMP plasmid DNA, consumables, sourcing responsibility and markups"],
  ["Manufacturing","Batch fee, scope, facility charges and changeover"],
  ["Release and stability","Assay transfer, testing, external laboratories and stability commitments"],
  ["Failure and interruption","Replacement terms, schedule priority and material liability"],
  ["Storage and logistics","Qualified storage, cold-chain shipment and handling"],
];
function ComparisonTable({rows, first, second}:{rows:string[][];first:string;second:string}) {
  return <div className="overflow-x-auto rounded-xl border border-slate-200"><table className="w-full border-collapse text-left text-sm leading-6"><thead className="bg-slate-100"><tr><th scope="col" className="p-3">{first}</th><th scope="col" className="p-3">{second}</th></tr></thead><tbody>{rows.map(([a,b])=><tr key={a} className="border-t border-slate-200"><th scope="row" className="min-w-36 p-3 font-semibold">{a}</th><td className="p-3">{b}</td></tr>)}</tbody></table></div>;
}
export const metadata = articleMetadata(slug);

export default function Page() {
  return <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
    <ArticleSeo slug={slug}/>
    <h1 className="max-w-5xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">How to Select a Lentiviral Vector CDMO: A Practical Guide for Cell and Gene Therapy Developers</h1>
    <ArticleIntro slug={slug} sections={sections}/>
    <article className="min-w-0 space-y-10 text-base leading-7 text-slate-700">
      <p className="text-lg leading-8">Selecting a lentiviral vector (LVV) contract development and manufacturing organization (CDMO) is a consequential CMC decision. The partner can influence manufacturing costs, supply reliability, clinical milestones and lifecycle readiness. Evaluate actual project fit rather than headline batch price or advertised capacity.</p>
      <div className="rounded-xl border border-teal-200 bg-teal-50 p-5">
        <h2 className="text-lg font-bold text-teal-950">Three qualification gates before scoring</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6">
          <li>Site-specific GMP suitability, quality audit evidence and relevant inspection history.</li>
          <li>Access to appropriate safety, potency and other product-specific analytical capabilities, including qualified external laboratories where justified.</li>
          <li>Acceptable IP ownership, contractual rights and process portability.</li>
        </ol>
        <p className="mt-4">Start with our <Link href={directory} className={link}>lentiviral vector CDMO directory</Link> or <a href="#cdmo-selection-scorecard" className={link}>jump to the interactive scorecard</a>.</p>
      </div>
      <section className={section}><h2 id="requirements" className={heading}>1. Define your program and lifecycle requirements</h2>
        <p>Document the target program, anticipated clinical and commercial needs, required service scope and decision deadlines before contacting providers. Early-stage suitability does not necessarily translate to long-term commercial fit.</p>
        <ComparisonTable rows={tableRows} first="Evaluation area" second="Key considerations"/>
      </section>
      <section className={section}><h2 id="technical-fit" className={heading}>2. Evaluate LVV-specific technical and platform experience</h2>
        <p>Experience with other viral vector modalities is not a substitute for relevant LVV experience. Request evidence from the specific facility and team assigned to your program.</p>
        <ul className={list}><li>Relevant platform and product experience at the intended development stage.</li><li>Documented manufacturing and product quality performance using comparable measurement approaches.</li><li>Appropriate characterization, functional testing and safety testing arrangements.</li><li>Scale and equipment compatibility, analytical transfer experience and lifecycle support.</li></ul>
        <p>Ask which capabilities are performed in-house and which are outsourced, and verify how responsibilities, oversight and data ownership are managed.</p>
      </section>
      <section className={section}><h2 id="gmp" className={heading}>3. Assess GMP and regulatory readiness</h2>
        <p>Review site-specific inspection outcomes, quality audit findings, data integrity controls, change control, deviation and CAPA management, batch documentation and release processes. Examine phase-appropriate analytical readiness and experience supporting relevant CMC submissions.</p>
        <p>Do not infer facility suitability from corporate-level claims or a sister site’s track record. Qualification is product- and site-specific; review it with your Quality and Regulatory teams.</p>
      </section>
      <section className={section}><h2 id="transfer" className={heading}>4. Scrutinize technology transfer and platform lock-in</h2>
        <p>A low manufacturing quote can become expensive when a receiving site needs additional development or documentation work. Clarify the scope before signing an agreement.</p>
        <ul className={list}><li>How will transfer gaps be evaluated and governed?</li><li>Is the proposed platform compatible with the existing product and process?</li><li>What records, acceptance criteria and responsibilities are required?</li><li>Who owns improvements, methods and deliverables developed during the engagement?</li><li>Can the client transfer its process and data to another provider later?</li></ul>
        <p>Document milestones, change approval processes, escalation pathways and exit terms before kickoff.</p>
      </section>
      <section className={section}><h2 id="economics" className={heading}>5. Compare total manufacturing economics</h2>
        <p>Compare equivalent scopes over the intended lifecycle. A quoted GMP batch price alone excludes important transfer, testing, continuity and release risks. An estimated cost per released, usable dose is more informative where dose and release assumptions are comparable.</p>
        <ComparisonTable rows={costRows} first="Cost category" second="Questions to resolve"/>
        <p>Use the <Link href="/tools/lvv-cogs-calculator" className={link}>LVV cost-of-goods calculator</Link> for scenario planning. Costs, lead times and batch outcomes should be based on documented proposals and program-specific assumptions, not universal benchmarks.</p>
        <Link href="/request-cdmo-shortlist" className="inline-block rounded-lg bg-teal-800 px-5 py-3 font-semibold text-white hover:bg-teal-900">Request a CDMO shortlist</Link>
      </section>
      <section className={section}><h2 id="capacity" className={heading}>6. Verify real capacity, lead times and supply reliability</h2>
        <p>Installed capacity is not the same as available GMP slots. Request a realistic schedule, contractual reservation terms, supply commitments, subcontractor dependencies, business continuity arrangements and contingency plans. Review financial stability and site-level team continuity through appropriate due diligence.</p>
        <p>Explore <Link href={directory} className={link}>U.S. lentivirus CDMO</Link> listings in the global directory or open the <Link href={directory+"/us"} className={link}>United States regional view</Link>. Always confirm current capacity and availability directly with the provider.</p>
      </section>
      <section className={section}><h2 id="cdmo-selection-scorecard" className={heading}>7. Compare candidates using the CDMO selection scorecard</h2>
        <p>Compare two to five candidates using the same ten criteria as our standalone <Link href="/tools/cdmo-scorecard" className={link}>CDMO Selection Scorecard</Link>. The suggested weights are an editorial starting point, not an industry benchmark. Customize them for the program.</p>
        <ComparisonTable rows={criteria.map(c=>[c.name,String(c.weight)+"% — "+c.evidence])} first="Evaluation criterion" second="Default weight and evidence"/>
        <p className="text-sm">Rate documented project fit from 1 (does not meet the specific requirement) to 5 (exceeds the specific requirement). Leave unconfirmed criteria pending; do not equate unavailable information with poor performance. The user-entered comparison is calculated only after all positive-weight criteria for that candidate are rated; it is not a public supplier rating. Mandatory qualification gates remain separate from scoring.</p>
        <div className="not-prose"><Scorecard blank /></div>
      </section>
      <section className={section}><h2 id="workflow" className={heading}>8. Follow a structured selection workflow</h2>
        <ol className="list-decimal space-y-2 pl-6"><li>Define product, lifecycle and outsourcing requirements.</li><li>Build a longlist using industry directories and references.</li><li>Screen platform fit, geography and service scope.</li><li>Issue a standardized request for information (RFI).</li><li>Shortlist candidates using qualification gates and RFI evidence.</li><li>Conduct appropriate technical and quality due diligence.</li><li>Request comparable proposals (RFPs).</li><li>Score verified criteria and consider unresolved risks.</li><li>Negotiate the commercial and quality agreements, IP and exit terms.</li><li>Establish governance, milestones and escalation plans.</li></ol>
      </section>
      <section className="space-y-4 rounded-2xl border border-teal-200 bg-teal-50 p-6"><h2 id="shortlist" className={heading}>9. Request a customized CDMO shortlist</h2>
        <p>Share non-confidential information about your modality, development stage, scope, geography and target start window. Our editorial team can review the inquiry and discuss potential next steps. This is an initial request, not an automatic match or supplier qualification.</p>
        <Link href="/request-cdmo-shortlist" className="inline-block rounded-lg bg-teal-800 px-5 py-3 font-semibold text-white hover:bg-teal-900">Request a CDMO shortlist →</Link>
        <p className="text-sm">Do not submit confidential sequences, proprietary process information or patient information.</p>
      </section>
      <section className={section}><h2 id="faq" className={heading}>Frequently asked questions</h2>
        <h3 className="text-lg font-bold text-slate-950">How long does lentiviral vector CDMO technology transfer take?</h3><p>Timelines vary by process readiness, facility compatibility, analytical work, supplier lead times and release requirements. Ask each vendor for a milestone-based schedule and assumptions rather than relying on generic estimates.</p>
        <h3 className="text-lg font-bold text-slate-950">What is the difference between engineering and GMP runs?</h3><p>An engineering run supports receiving-site readiness and can help identify gaps before GMP manufacturing. Its scope and controls depend on the transfer plan. Clinical material requires the applicable GMP controls, testing and release authorization.</p>
        <h3 className="text-lg font-bold text-slate-950">How many CDMOs should we invite to an RFP?</h3><p>Screen a broad longlist with a lightweight RFI and focus detailed RFP work on a manageable set of qualified candidates. Three to five finalists is an illustrative planning choice, not a required number.</p>
        <h3 className="text-lg font-bold text-slate-950">Should plasmid DNA be sourced from the same provider?</h3><p>Integrated sourcing can simplify vendor coordination; separate suppliers may offer different commercial terms and flexibility. Compare total landed cost, quality responsibility, supplier availability and transfer rights. See the <Link href="/directory/gmp-plasmid-dna-suppliers" className={link}>GMP plasmid DNA supplier directory</Link>.</p>
      </section>
      <section className={section}><h2 className={heading}>Conclusion</h2><p>The best partner is not necessarily the largest or the lowest-priced. Select a provider whose documented capabilities, quality systems, supply reliability and terms fit your program’s lifecycle. Start with the <Link href={directory} className={link}>lentiviral vector CDMO directory</Link>, compare your candidates, then verify critical requirements directly.</p><p className="text-sm italic">Editorial note: This guide is general decision support, not a regulatory qualification or recommendation. Verify individual providers and claims independently.</p></section>
    </article>
    <ArticleEnd slug={slug}/>
  </main>;
}
