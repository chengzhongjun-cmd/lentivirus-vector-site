import type { Metadata } from "next";
import Link from "next/link";
import { ArticleIntro, ArticleEnd } from "@/components/ArticleExtras";
import { localizedUrls } from "@/lib/seo";
import { findArticle } from "@/lib/editorial";

const slug = "fda-potency-assurance-in-vivo-car-t";
const entry = findArticle(slug)!;
export const metadata: Metadata = {
  title: entry.title,
  description: entry.summary,
  alternates: localizedUrls("/articles/" + slug),
  openGraph: { title: entry.title, description: entry.summary, type: "article", publishedTime: entry.date ?? undefined, url: "https://www.lentivirusvector.com/articles/" + slug },
};

const sections = [
  {id:"background",title:"1. Regulatory background"},
  {id:"ex-vivo-vs-in-vivo",title:"2. Ex vivo versus in vivo CAR-T"},
  {id:"mechanism",title:"3. Mechanism-of-action-based potency assurance"},
  {id:"functional-titer",title:"4. Functional titer versus therapeutic potency"},
  {id:"assay-matrix",title:"5. Proposed tLVV assay matrix"},
  {id:"manufacturing",title:"6. Manufacturing and process development"},
  {id:"development",title:"7. Phase-appropriate development strategy"},
  {id:"clinical",title:"8. Clinical outcomes and specification setting"},
  {id:"industry",title:"9. Strategic implications and conclusion"},
  {id:"references",title:"References"},
];
const fda = "https://www.fda.gov/media/196183/download";
const references = [
  ["FDA. Potency Assurance for Cellular and Gene Therapy Products. Final guidance, November 2026 (especially Sections IV and V).",fda],
  ["FDA. FDA Provides Clarity to Support Cell and Gene Therapy Development and Quality. November 2, 2026.","https://www.fda.gov/news-events/press-announcements/fda-provides-clarity-support-cell-and-gene-therapy-development-and-quality"],
  ["FDA. Chemistry, Manufacturing, and Control Information for Human Gene Therapy Investigational New Drug Applications. January 2020.","https://www.fda.gov/media/113760/download"],
  ["FDA. Considerations for the Development of Chimeric Antigen Receptor (CAR) T Cell Products. January 2024.","https://www.fda.gov/regulatory-information/search-fda-guidance-documents/considerations-development-chimeric-antigen-receptor-car-t-cell-products"],
];
const comparison = [
  ["Final drug product","Genetically modified T cells","Targeted lentiviral vector (tLVV)"],
  ["LVV role","Manufacturing material","Therapeutic drug product"],
  ["Dose measurement","CAR-positive cells or another justified cell-based metric","Functional vector units or another justified dose metric"],
  ["Target-cell selection","Controlled during manufacturing","Depends on targeting properties and patient biology"],
  ["CAR expression","Measured before administration","Occurs inside the patient"],
  ["Therapeutic functionality","Assessed on manufactured cells","Assessed through vector and cellular bioassays"],
  ["Off-target transduction","More constrained by cell processing","Important product-specific safety consideration"],
];
const matrix = [
  ["Vector genome titer","Vector quantity","Release and characterization"],
  ["p24 or particle concentration","Physical particle quantity","Characterization"],
  ["Target-cell functional titer","Productive transduction","Core potency release assay candidate"],
  ["CAR protein expression","Successful transgene expression","Core potency release assay candidate"],
  ["Targeting ligand binding","Target-cell recognition","Release or characterization"],
  ["Envelope composition","Targeting-related particle attributes","Characterization and process control"],
  ["Off-target transduction","Cell-type selectivity","Safety characterization and risk-based control"],
  ["Antigen-specific cytotoxicity","Generated CAR-T functionality","Functional characterization or potential release assay"],
  ["Cytokine response","Antigen-specific activation","Characterization"],
  ["Vector genome integrity","Transgene integrity","Release or characterization"],
];
const risks = [
  ["Upstream production","Variability in targeting ligand and envelope incorporation"],
  ["Clarification","Differential recovery of functional particle populations"],
  ["Chromatography","Changes in recovered particle populations and biological activity"],
  ["UF/DF","Aggregation, membrane interactions and potency loss"],
  ["Sterile filtration","Selective retention of particle subpopulations"],
  ["Formulation and filling","Loss of biological activity"],
  ["Freeze-thaw and storage","Differential degradation of potency-related attributes"],
  ["Administration","Dilution, hold-time and infusion-device compatibility"],
];
const roadmap = [
  ["Pre-IND","MOA assessment, potency-related CQAs, target-cell bioassay development and FDA engagement"],
  ["Phase I","Product-specific release bioassays, qualified dose determination assay and reference materials; collect clinical PD data"],
  ["Phase II","Refine assays and investigate relationships between batch attributes and clinical responses"],
  ["Pivotal studies","Qualified potency release assays, established control strategy and justified specifications"],
  ["BLA","Validated commercial release assays and specifications informed by clinically evaluated lots"],
  ["Commercial","Continued process verification and potency trending; controlled assay changes and reference material replacement"],
];
const priorities = [
  ["Target-cell functional potency assays","Very high"],["Targeting specificity characterization","Very high"],["Manufacturing comparability","Very high"],["Clinical potency correlation","Very high"],["Reference standard development","High"],["Stability-indicating potency assays","High"],["Conventional physical titer measurement","Supporting"],
];
function Ref({ n }: { n: number }) {return <sup><a href={"#ref-"+n} className="font-semibold text-teal-800 underline">[{n}]</a></sup>;}
function DataTable({ headers, rows, caption }: {headers: string[]; rows: string[][]; caption: string}) {
  return <div className="not-prose my-6 overflow-x-auto rounded-xl border border-slate-200">
    <table className="w-full min-w-[34rem] border-collapse text-left text-sm leading-6">
      <caption className="bg-white px-4 py-3 text-left font-semibold text-slate-700">{caption}</caption>
      <thead className="bg-slate-100 text-slate-900"><tr>{headers.map(h=><th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
      <tbody className="divide-y divide-slate-200">{rows.map(r=><tr key={r[0]}><th scope="row" className="px-4 py-3 align-top font-semibold text-slate-900">{r[0]}</th>{r.slice(1).map((v,i)=><td className="px-4 py-3 align-top text-slate-700" key={i}>{v}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}
function Sequence({items}: {items: string[][]}) {
  return <ol className="not-prose my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{items.map(([label,detail],i)=><li key={label} className="rounded-xl border border-slate-200 bg-slate-50 p-4"><div className="text-xs font-semibold text-teal-800">Step {i+1}</div><div className="mt-1 font-bold text-slate-900">{label}</div><p className="mt-2 text-sm leading-6 text-slate-700">{detail}</p></li>)}</ol>;
}
export default function ArticlePage() {
  const heading = "scroll-mt-24 pt-8 text-2xl font-bold tracking-tight text-slate-950 md:text-3xl";
  return <main className="mx-auto max-w-5xl px-6 py-12 md:py-16">
    <Link href="/#expertise" className="text-sm font-semibold text-slate-600 underline">← Back to Technical Focus</Link>
    <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-teal-700">Analytical Development · Regulatory CMC · In Vivo CAR-T</p>
    <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">{entry.title}</h1>
    <p className="mt-4 text-lg leading-relaxed text-slate-600">{entry.summary}</p>
    <ArticleIntro slug={slug} sections={sections}/>
    <article className="prose prose-slate max-w-none prose-p:leading-relaxed prose-a:text-teal-800">
      <h2 id="background" className={heading}>1. Regulatory background</h2>
      <p>On November 2, 2026, FDA announced its final guidance, <a href={fda}>Potency Assurance for Cellular and Gene Therapy Products</a>, superseding its January 2011 potency testing guidance. The November 2026 guidance describes a science- and risk-based strategy for managing potency throughout development and commercialization. It is broader than selection of a single lot release assay.<Ref n={1}/><Ref n={2}/></p>
      <p>A Potency Assurance Strategy (PAS) connects product understanding, material controls, manufacturing process design, process controls, in-process measurements and release testing. The same potency-related attributes inform stability, comparability and ongoing process verification.</p>
      <aside className="not-prose rounded-xl border border-teal-200 bg-teal-50 p-5 text-teal-950"><p className="font-bold">Key implication for targeted LVV</p><p className="mt-2 leading-7">Demonstrate not only vector quantity or infectivity, but also the ability of the product to support the intended therapeutic activity. The relevant product-specific risks determine which attributes must be tested at release and which can be assured by other controls.</p></aside>
      <h2 id="ex-vivo-vs-in-vivo" className={heading}>2. Fundamental differences between ex vivo and in vivo CAR-T</h2>
      <DataTable caption="Comparison of the two manufacturing and delivery models" headers={["Attribute","Ex vivo CAR-T","tLVV-based in vivo CAR-T"]} rows={comparison}/>
      <p>In vivo CAR-T transfers part of the cellular engineering process into the patient. The administered vector, rather than the engineered T-cell population, is the drug product in this model. While the 2024 CAR-T guidance provides useful context for the functionality of engineered cells, the directly administered vector also warrants the distinct gene therapy considerations in the 2026 potency assurance and 2020 gene therapy IND CMC guidances.<Ref n={1}/><Ref n={3}/><Ref n={4}/></p>
      <h2 id="mechanism" className={heading}>3. Mechanism-of-action-based potency assurance</h2>
      <Sequence items={[
        ["Targeted LVV drug product","Particle integrity, genome integrity and envelope composition"],
        ["Target-cell recognition","Targeting ligand binding and cell-type selectivity"],
        ["Productive gene delivery","Functional transduction into intended T cells"],
        ["CAR expression","Generation of CAR-expressing T cells"],
        ["CAR-T functionality","Antigen-specific activation and cytotoxicity"],
        ["Clinical pharmacodynamics","Expansion, persistence and target-cell depletion"],
      ]}/>
      <p className="text-sm text-slate-600">Conceptual biological sequence; not a required six-assay release panel.</p>
      <p>Section V.B of the FDA guidance recommends a quantitative assay for transgene RNA, protein expression or protein activity in transduced cells for directly administered gene therapy vectors, generally even during the earliest development phase. Subsequent development should assess risks to vector particle integrity, gene delivery and nucleic acid quality; additional assays may be needed when these risks remain insufficiently controlled.<Ref n={1}/></p>
      <p>FDA does not require any single bioassay to reproduce the entire mechanism of action. Its purpose is to measure a potency-related critical quality attribute (CQA) that remains at risk. Multiple complementary release assays, characterization studies and process controls can collectively reduce risks.<Ref n={1}/></p>
      <h2 id="functional-titer" className={heading}>4. Functional titer is not necessarily equivalent to therapeutic potency</h2>
      <p>A functional titer measured on a permissive engineered cell line may not reflect target-dependent transduction or CAR expression in a relevant T-cell population. An assay can be useful for dose determination or batch consistency without being a validated predictor of clinical response.</p>
      <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
        <div className="text-sm font-semibold uppercase tracking-wide text-teal-700">Illustrative comparison</div>
        <h3 className="mt-2 text-xl font-bold text-slate-900">Same measured titer, different CAR expression</h3>
        <div className="mt-5 grid grid-cols-2 gap-3">{["Batch A","Batch B"].map(b=><div key={b} className="rounded-lg bg-slate-50 p-3"><p className="text-sm font-semibold">{b}</p><p className="text-lg font-bold">1 × 10⁸ TU/mL</p><p className="text-xs text-slate-600">Cell-line functional titer</p></div>)}</div>
        <p className="mt-5 text-sm font-semibold">Primary T-cell CAR expression (%)</p>
        <div className="mt-3 space-y-3">{[["Batch A",40],["Batch B",10]].map(([b,v])=><div key={b} className="grid grid-cols-[4.5rem_1fr_3rem] items-center gap-2 text-sm"><span>{b}</span><div className="h-6 rounded bg-slate-100"><div className="h-6 rounded bg-teal-700" style={{width: Number(v)*2+"%"}}/></div><strong>{v}%</strong></div>)}</div>
        <p className="mt-3 text-xs text-slate-600">Hypothetical values, not experimental data. The bars are shown on the same 0–50% scale. The example assumes comparable assay conditions; a fourfold difference in this readout is not evidence of a fourfold clinical efficacy difference.</p>
      </figure>
      <p>Distinguish vector quantity, target-cell functional potency and therapeutic functionality. A suitably justified target-cell functional assay that measures CAR expression could address more than one dimension. Primary-cell bioassays may be more biologically relevant but can introduce donor variability; a cell-line-based assay may be appropriate if its relevance and limitations are adequately characterized. The guidance recommends managing assay variability and using suitable reference materials and controls.<Ref n={1}/></p>
      <h2 id="assay-matrix" className={heading}>5. Proposed tLVV potency assay matrix</h2>
      <DataTable caption="Candidate analytical measurements and intended uses (editorial proposal)" headers={["Analytical assay","Attribute measured","Proposed application"]} rows={matrix}/>
      <div className="not-prose my-6 space-y-3">{[
        ["Tier 1 — Core potency","Target-cell functional transduction and CAR expression."],
        ["Tier 2 — Mechanistic characterization","Targeting ligand activity, cell selectivity, envelope composition and genome integrity."],
        ["Tier 3 — Therapeutic functionality","Antigen-specific cytotoxicity, activation and related cellular responses."],
      ].map(([h,d])=><div key={h} className="rounded-xl border border-slate-200 bg-slate-50 p-4"><h3 className="font-bold text-teal-900">{h}</h3><p className="mt-1 text-slate-700">{d}</p></div>)}</div>
      <p>Physical particle concentration is not itself a measure of therapeutic potency. Off-target transduction is both a selectivity-related attribute and an important safety consideration. These tests may be controlled through characterization, release or validated process controls as justified by product-specific risks. A separate cytotoxicity release assay is not explicitly mandated for every vector platform.</p>
      <h2 id="manufacturing" className={heading}>6. Implications for tLVV manufacturing and process development</h2>
      <DataTable caption="Illustrative potency risks to evaluate across the manufacturing lifecycle" headers={["Unit operation","Potential potency-related risk"]} rows={risks}/>
      <p>FDA recommends using potency assays in process development, process characterization, process qualification, comparability and continued process verification. Where justified, stability or in-use studies should capture changes in relevant potency-related CQAs. Comparability studies may need characterization beyond routine release tests if a process change introduces different risks.<Ref n={1}/></p>
      <p>Evaluate DSP performance using functional recovery in addition to physical particle recovery. Complement conventional titer and yield measures with relevant assessments of target-cell transduction, CAR expression, functional-to-physical particle ratios, cell selectivity and stability. The assumption that every process change affects these properties must be tested, not taken as established for a particular platform.</p>
      <p>Related reading: <Link href="/articles/lvv-downstream-purification-platforms">LVV downstream purification platforms</Link> and <Link href="/articles/lvv-upstream-manufacturing">LVV upstream manufacturing</Link>.</p>
      <h2 id="development" className={heading}>7. Phase-appropriate potency development strategy</h2>
      <DataTable caption="Recommended phase-appropriate priorities" headers={["Development stage","Analytical and CMC priorities"]} rows={roadmap}/>
      <p>FDA recommends engagement with CBER early in development. For directly administered viral vectors, incorporate a relevant expression or activity assay early, and qualify potency release assays as soon as feasible and no later than the start of studies intended to provide the pivotal evidence of safety and effectiveness. Validated assays are required for licensed drug product release; dose determination assays should be suitable for use before clinical studies.<Ref n={1}/><Ref n={3}/></p>
      <p>Develop a representative reference material, independent controls where appropriate, and a plan for reference lot replacement and stability assessment. Consider assay precision, specificity, range, accuracy and robustness, especially when using biological reagents or variable donor cells.</p>
      <h2 id="clinical" className={heading}>8. Linking tLVV potency to clinical outcomes</h2>
      <Sequence items={[
        ["Administered vector dose","Document functional dose and batch-specific analytical attributes."],
        ["Target-cell transduction","Evaluate generation of CAR-expressing cells where feasible."],
        ["CAR-T expansion and persistence","Track relevant cellular pharmacodynamic measurements."],
        ["Clinical outcomes","Evaluate associations with target-cell depletion, response and safety."],
      ]}/>
      <p>These are hypotheses about biological relationships, not established clinical surrogate endpoints. Patient-specific immune status, target-cell availability, antigen burden and other factors may influence response independently of batch potency. Linking lots and analytical data to clinical experience can support appropriate specifications without assuming a deterministic relationship between titer and outcome.</p>
      <p>The guidance recommends setting a quantitative lower potency limit and, when warranted by potential safety risks, an upper limit. For licensed products, specifications should support consistency with lots evaluated in the studies providing primary evidence of effectiveness.<Ref n={1}/></p>
      <p>For further context: <Link href="/articles/beyond-functional-titer">Linking targeted LVV quality to tissue-level pharmacodynamics and clinical outcomes</Link> and the <Link href="/tracker">in vivo CAR-T clinical tracker</Link>.</p>
      <h2 id="industry" className={heading}>9. Strategic implications and conclusion</h2>
      <DataTable caption="Editorial assessment of strategic importance for tLVV development" headers={["Capability","Strategic importance"]} rows={priorities}/>
      <p>FDA’s 2026 guidance reinforces that tLVV manufacturing success cannot be defined solely by volumetric functional titer, recovery or particle concentration. A competitive platform will need to demonstrate consistent target-cell-specific biological activity, reproducible CAR expression, appropriate therapeutic functionality, control of selectivity-related risks, robust comparability and clinically informed potency specifications.</p>
      <p><strong>The objective is not simply producing more lentiviral vector, but consistently delivering vector with appropriate biological activity for generating functional CAR-T cells in the intended cell population.</strong></p>
      <h2 id="references" className={heading}>References</h2>
      <ol className="space-y-3 pl-6 text-sm">{references.map(([name,url],i)=><li key={url} id={"ref-"+(i+1)}><a href={url} target="_blank" rel="noopener noreferrer">{name}</a></li>)}</ol>
      <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">Independent scientific interpretation of published FDA guidance, not regulatory advice or a mandatory FDA-prescribed analytical panel. The assay matrix, priorities, process-risk assessments and numerical example are illustrative and require product-specific justification.</p>
    </article>
    <ArticleEnd slug={slug}/>
  </main>;
}
