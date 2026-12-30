import { MemberDownload } from "@/components/MemberActions";
import styles from "./report.module.css";
import { ArticleEnd } from "@/components/ArticleExtras";
import { findArticle } from "@/lib/editorial";
import { articleMetadata } from "@/lib/search-content";
import { ArticleSeo } from "@/components/SeoMarkup";

const slug = "anito-cel-vs-carvykti";
const path = "/articles/" + slug;
const article = findArticle(slug)!;
const sections = [
  {id:"approval", title:"Why the FDA and ASH numbers differ"},
  {id:"durability", title:"How durable are the responses?"},
  {id:"safety", title:"What the safety data can tell us"},
  {id:"sales", title:"How many infusions would generate $2–4 billion?"},
];
export const metadata = articleMetadata("anito-cel-vs-carvykti");

export default function Comparison() {
  return <main className={styles.report}>
    <ArticleSeo slug="anito-cel-vs-carvykti" />
    <div className={styles.kicker}>{article.category} <span>Multiple myeloma</span></div>
    <h1>Anito-cel vs. Carvykti<span>FDA Approval, Clinical Evidence and Sales Outlook</span></h1>
    <div className={styles.byline}>
      <span>LentivirusVector.com editorial team</span>
      <time dateTime={article.date!}>Dec 22, 2026</time>
      <a href={"/zh"+path} lang="zh-CN">中文摘要</a>
    </div>
    <p className={styles.lead}>Gilead’s Zenddmya (anito-cel) gives adults with heavily pretreated multiple myeloma another BCMA-directed CAR-T option. Its most interesting early signal is neurological safety. Carvykti (cilta-cel) has the stronger evidence for long-term disease control and can reach patients earlier.</p>
    <div className={styles.layout}>
    <nav className={styles.contents} aria-label="Table of contents">
      <strong>In this article</strong>
      {sections.map((section,i)=><a key={section.id} href={"#"+section.id}>
        <span>0{i+1}</span>{["FDA approval","Response durability","Safety signals","Sales outlook"][i]}
      </a>)}
    </nav>
    <article className={styles.body}>
      <h2 id="approval"><span aria-hidden="true">01</span>{sections[0].title}</h2>
      <p>On December 21, 2026, the <a href="https://www.fda.gov/vaccines-blood-biologics/zenddmya">FDA granted accelerated approval</a> to anito-cel for adults with relapsed or refractory multiple myeloma after at least three prior lines including a proteasome inhibitor, an immunomodulatory agent and an anti-CD38 antibody. The agency announced the decision the next day.</p>
      <p>Both drugs are ex vivo therapies made from a patient’s own T cells. Anito-cel uses a D-Domain to recognize BCMA. Carvykti uses two BCMA-binding domains. The <a href="https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/carvykti">Carvykti indication</a> begins after one prior line including a proteasome inhibitor and an immunomodulatory agent in patients whose disease is refractory to lenalidomide.</p>
      <p>Two sets of numbers describe the same single-arm phase 2 trial, iMMagine-1. The <a href="https://www.fda.gov/vaccines-blood-biologics/whats-new-biologics/cber-statement-fda-approval-zenddmya-relapsed-or-refractory-multiple-myeloma">FDA review</a> and the <a href="https://investors.gilead.com/news/news-details/2026/Anito-cel-Shows-Durable-Disease-Control-as-Multiple-Myeloma-Data-Matures/default.aspx">ASH 2026 update</a> used different analysis populations and follow-up. Readers should keep each response rate with its denominator.</p>
      <div className={styles.data}>
        <table>
          <caption>iMMagine-1 results by analysis</caption>
          <thead><tr><th scope="col">Measure</th><th scope="col">FDA</th><th scope="col">ASH update</th></tr></thead>
          <tbody>
            <tr><th scope="row">Patients</th><td>113</td><td>117</td></tr>
            <tr><th scope="row">Overall response</th><td>95%</td><td>96% (112/117)</td></tr>
            <tr><th scope="row">Complete or stringent complete response</th><td>61%</td><td>76% (89/117)</td></tr>
          </tbody>
        </table>
      </div>
      <p className={styles.note}>In the FDA analysis, 87% had disease refractory to three drug classes. Median response duration was <strong>25.6 months</strong>. The agency based its decision on response rate and duration. Continued approval may depend on confirmation of clinical benefit.</p>
      <h2 id="durability"><span aria-hidden="true">02</span>{sections[1].title}</h2>
      <p>Response duration starts when a patient responds. Progression-free survival (PFS) also accounts for patients who never respond. In the <a href="https://doi.org/10.1056/NEJMoa2610130">updated iMMagine-1 analysis</a>, estimated 18-month PFS was <strong>69%</strong> and overall survival was 90%. Only 46% had experienced a PFS event, so the estimated median of 26.5 months could change with follow-up.</p>
      <p>In <a href="https://pubmed.ncbi.nlm.nih.gov/35658469/">CARTITUDE-1</a>, 97.9% of 97 Carvykti recipients responded and 82.5% achieved a stringent complete response at a median follow-up of 27.7 months. The more informative finding came later. <a href="https://pubmed.ncbi.nlm.nih.gov/40459151/"><strong>Thirty-two of 97 patients</strong></a> remained progression-free for at least five years without maintenance or subsequent myeloma treatment.</p>
      <p>In earlier lines, the randomized <a href="https://pubmed.ncbi.nlm.nih.gov/41519141/">CARTITUDE-4 trial</a> found a survival benefit for Carvykti versus standard care (hazard ratio for death 0.55, 95% CI 0.39–0.79). Neither trial directly compared the two CAR-T products. Differences in prior therapy, patient selection and observation time prevent a reliable efficacy ranking.</p>
      <h2 id="safety"><span aria-hidden="true">03</span>{sections[2].title}</h2>
      <p>Among 117 anito-cel recipients, one experienced grade 3 or higher cytokine release syndrome. Nine developed immune effector cell-associated neurotoxicity syndrome (ICANS), including one grade 3 case. Investigators reported no cases of parkinsonism, cranial nerve palsy or Guillain-Barré syndrome in this analysis.</p>
      <p>The <a href="https://www.fda.gov/media/156560/download">Carvykti prescribing information</a> pools 285 recipients across CARTITUDE-1 and CARTITUDE-4. It reports ICANS in 13%, parkinsonism in 3% and cranial nerve palsies in 7%. Rare, delayed events can emerge as more patients receive treatment and follow-up lengthens. The observed difference warrants surveillance, and comparative safety remains uncertain.</p>
      <p className={styles.note}>Zenddmya also carries a boxed warning covering cytokine release syndrome, neurological toxicity, severe immune activation (IEC-HS), prolonged low blood counts and secondary T-cell malignancies.</p>
      <h2 id="sales"><span aria-hidden="true">04</span>{sections[3].title}</h2>
      <p><a href="https://www.reuters.com/legal/litigation/us-fda-approves-gileads-blood-cancer-cell-therapy-2026-12-22/">Reuters reported</a> a US list price of $618,000 for Zenddmya versus roughly $572,000 for Carvykti. The 8% premium raises a question for payers. Will any reduction in toxicity-related care offset the price difference? The available trials cannot answer that yet.</p>
      <p>Our illustrative worldwide sales model multiplies annual paid infusions by assumed average net revenue per infusion. At $500,000 per patient, every 1,000 infusions generate $500 million. Lower international prices or larger discounts would raise the volume needed.</p>
      <div className={styles.data}>
      <table>
        <caption>Annual product sales under two net price assumptions</caption>
        <thead><tr><th scope="col">Infusions per year</th><th scope="col">$400,000 each</th><th scope="col">$500,000 each</th></tr></thead>
        <tbody>{[2000,4000,6000,8000,10000].map(n=><tr key={n}><th scope="row">{n.toLocaleString("en-US")}</th><td>${(n*0.0004).toFixed(1)}B</td><td>${(n*0.0005).toFixed(1)}B</td></tr>)}</tbody>
      </table>
      </div>
      <div className="my-4 rounded-lg border border-teal-200 bg-teal-50 p-4"><p className="font-semibold">2027–2030 anito-cel and cilta-cel sales forecast workbook</p><p className="text-sm">Editable scenario model for educational research. Assumptions are not company guidance or investment advice.</p><MemberDownload dataset="sales-model" label="Download Excel model · Free account"/></div>
      <p>The $2–4 billion scenario requires <strong>4,000–8,000 annual infusions</strong> at the higher assumed net price. These are editorial scenarios. Neither actual net revenue per patient nor future demand is established.</p>
      <p>Supply matters too. <a href="https://investors.gilead.com/news/news-details/2026/FDA-Approves-ZENDDMYA-anitocabtagene-autoleucel-or-anito-cel-a-Single-Infusion-CAR-T-Cell-Therapy-for-Relapsed-or-Refractory-Multiple-Myeloma/default.aspx">Gilead reported</a> 98% first-pass manufacturing success across clinical studies. That figure alone cannot predict how many referred patients will receive an infusion. Commercial turnaround times, treatment slots and the fraction of patients who reach infusion will help test the sales assumptions.</p>
      <p className={styles.outlook}><strong>What to watch next</strong> The phase 3 <a href="https://clinicaltrials.gov/study/NCT06413498">iMMagine-3 trial</a> compares anito-cel with standard care after one to three prior lines. A positive result followed by a broader indication could bring the two therapies into competition much earlier in the treatment course.</p>
    </article>
    </div>
    <ArticleEnd slug={slug}/>
  </main>;
}
