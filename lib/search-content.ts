import type { Metadata } from "next";
import { SITE, articles, findArticle } from "./editorial";
import { localizedUrls } from "./seo";

export const AUTHOR = "LentivirusVector.com editorial team";
export const searchContent: Record<(typeof articles)[number]["slug"], { keyword: string; title: string; description: string; related: string[] }> = {
  "how-to-select-a-lentiviral-vector-cdmo": { keyword: "how to select a lentiviral vector CDMO", title: "How to Select a Lentiviral Vector CDMO: Guide & Scorecard", description: "Evaluate and shortlist lentiviral vector CDMOs using an LVV-specific framework for GMP readiness, platform fit, transfer, total cost and an interactive scorecard.", related: ["lentiviral-vector-manufacturing", "tech-transfer-destroys-car-t-startups", "qbd-vs-speed"] },
  "lentiviral-vector-manufacturing": { keyword: "lentiviral vector manufacturing", title: "Lentiviral Vector Manufacturing: CMC, Costs & In Vivo CAR-T Guide", description: "A guide to LVV manufacturing for cell and gene therapy: process strategy, CMC requirements, cost drivers, technology transfer and in vivo CAR-T implications.", related: ["lvv-upstream-manufacturing", "lvv-downstream-purification-platforms", "tech-transfer-destroys-car-t-startups"] },
  "lvv-upstream-manufacturing": { keyword: "lentiviral vector upstream manufacturing", title: "LVV Upstream Manufacturing in the Era of In Vivo CAR-T", description: "Compare suspension, adherent and stable producer platforms for LVV upstream manufacturing: titer, process intensification, vector quality and in vivo CAR-T.", related: ["lentiviral-vector-manufacturing", "lvv-downstream-purification-platforms", "fda-potency-assurance-in-vivo-car-t"] },
  "lvv-downstream-purification-platforms": { keyword: "lentiviral vector purification", title: "LVV Downstream Purification: Platforms & Recovery Trade-offs", description: "Compare lentiviral vector purification platforms for capture and polishing, functional recovery, impurity clearance and in vivo CAR-T quality considerations.", related: ["lentiviral-vector-manufacturing", "lvv-upstream-manufacturing", "fda-potency-assurance-in-vivo-car-t"] },
  "fda-potency-assurance-in-vivo-car-t": { keyword: "FDA potency assurance targeted LVV", title: "FDA 2026 Potency Assurance Guidance: Targeted LVV In Vivo CAR-T", description: "How FDA’s 2026 potency assurance guidance informs target-cell functional titer, CMC controls, comparability and phase-appropriate targeted LVV development.", related: ["beyond-functional-titer", "lvv-downstream-purification-platforms", "qbd-vs-speed"] },
  "beyond-functional-titer": { keyword: "targeted LVV functional titer", title: "Beyond Functional Titer: Targeted LVV Potency & Clinical Outcomes", description: "Why cell-line functional titer is not therapeutic potency: how targeted LVV quality, cellular pharmacology and tissue response relate to clinical outcomes.", related: ["fda-potency-assurance-in-vivo-car-t", "in-vivo-car-t-clinical-results-2026", "lvv-upstream-manufacturing"] },
  "in-vivo-car-t-clinical-results-2026": { keyword: "in vivo CAR-T clinical results 2026", title: "In Vivo CAR-T Clinical Results 2026: CD19/CD20 & BCMA Update", description: "Explore 2026 in vivo CAR-T oncology and autoimmune results, including December updates, response denominators, durability, safety signals and LVV CMC implications.", related: ["beyond-functional-titer", "fda-potency-assurance-in-vivo-car-t", "anito-cel-vs-carvykti"] },
  "anito-cel-vs-carvykti": { keyword: "anito-cel vs Carvykti", title: "Anito-cel vs Carvykti: FDA Approval, Efficacy, Safety & Sales", description: "Compare anito-cel and Carvykti clinical evidence, response durability and neurological safety signals, plus illustrative $2–4B annual sales scenarios.", related: ["in-vivo-car-t-clinical-results-2026", "lentiviral-vector-manufacturing", "qbd-vs-speed"] },
  "qbd-vs-speed": { keyword: "phase I II CMC strategy CAR-T", title: "Phase I/II CMC Strategy for CAR-T: QbD vs Speed", description: "Balance speed to clinic and quality by design in early CAR-T and LVV development. Prioritize process knowledge, risk assessment and phase-appropriate controls.", related: ["tech-transfer-destroys-car-t-startups", "lentiviral-vector-manufacturing", "fda-potency-assurance-in-vivo-car-t"] },
  "tech-transfer-destroys-car-t-startups": { keyword: "CAR-T lentiviral vector technology transfer", title: "CAR-T Technology Transfer: LVV Risks & Readiness", description: "Identify CAR-T and lentiviral vector technology transfer risks, including process knowledge, equipment fit, quality systems and receiving-site readiness.", related: ["qbd-vs-speed", "lentiviral-vector-manufacturing", "lvv-downstream-purification-platforms"] },
};

export function articleMetadata(slug: string, chinese = false): Metadata {
  const a = findArticle(slug);
  if (!a) return {};
  const seo = searchContent[a.slug];
  const title = chinese ? a.zhTitle + " | 中文摘要" : seo.title;
  const description = chinese ? a.zhSummary : seo.description;
  const alternates = localizedUrls("/articles/" + slug, chinese);
  return {
    title, description, alternates,
    authors: [{ name: AUTHOR, url: SITE + "/about" }],
    openGraph: {
      type: "article", title, description, url: alternates.canonical,
      siteName: "LentivirusVector.com", locale: chinese ? "zh_CN" : "en_US",
      authors: [SITE + "/about"], publishedTime: a.date ?? undefined,
    },
    twitter: { card: "summary", title, description },
  };
}
