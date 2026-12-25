import type { Metadata } from "next";
import { SITE, articles, findArticle } from "./editorial";
import { localizedUrls } from "./seo";

export const AUTHOR = "LentivirusVector.com editorial team";
export const searchContent: Record<(typeof articles)[number]["slug"], { keyword: string; title: string; description: string; related: string[] }> = {
  "lentiviral-vector-manufacturing": { keyword: "lentiviral vector manufacturing", title: "Lentiviral Vector Manufacturing: Process & CMC Guide", description: "Explore lentiviral vector manufacturing workflows, costs, CDMO strategy, CMC requirements and technology transfer for cell and gene therapy professionals.", related: ["lvv-upstream-manufacturing", "lvv-downstream-purification-platforms", "tech-transfer-destroys-car-t-startups"] },
  "lvv-upstream-manufacturing": { keyword: "lentiviral vector upstream manufacturing", title: "Lentiviral Vector Upstream Manufacturing for In Vivo CAR-T", description: "Compare adherent, suspension and stable producer cell platforms for LVV upstream manufacturing, with process intensification and vector quality considerations.", related: ["lentiviral-vector-manufacturing", "lvv-downstream-purification-platforms", "fda-potency-assurance-in-vivo-car-t"] },
  "lvv-downstream-purification-platforms": { keyword: "lentiviral vector purification", title: "Lentiviral Vector Purification: DSP Platform Comparison", description: "Compare lentiviral vector purification platforms, including anion exchange, affinity, monoliths and polishing, with recovery and impurity clearance trade-offs.", related: ["lentiviral-vector-manufacturing", "lvv-upstream-manufacturing", "fda-potency-assurance-in-vivo-car-t"] },
  "fda-potency-assurance-in-vivo-car-t": { keyword: "FDA potency assurance targeted LVV", title: "FDA Potency Assurance for Targeted LVV In Vivo CAR-T", description: "Analyze FDA potency assurance guidance for targeted lentiviral vector in vivo CAR-T, including target-cell assays, CMC controls and phase-appropriate development.", related: ["beyond-functional-titer", "lvv-downstream-purification-platforms", "qbd-vs-speed"] },
  "beyond-functional-titer": { keyword: "targeted LVV functional titer", title: "Targeted LVV Functional Titer, Potency & Pharmacodynamics", description: "Explore what targeted lentiviral vector functional titer measures and how vector quality, cellular pharmacology and tissue response relate to clinical outcomes.", related: ["fda-potency-assurance-in-vivo-car-t", "in-vivo-car-t-clinical-results-2026", "lvv-upstream-manufacturing"] },
  "in-vivo-car-t-clinical-results-2026": { keyword: "in vivo CAR-T clinical results 2026", title: "In Vivo CAR-T Clinical Results 2026: CD19/CD20 & BCMA", description: "Review early in vivo CAR-T clinical disclosures from Legend, CARsgen, Kelonia and EsoBiotec, including doses, response durability, safety and LVV CMC implications.", related: ["beyond-functional-titer", "fda-potency-assurance-in-vivo-car-t", "anito-cel-vs-carvykti"] },
  "anito-cel-vs-carvykti": { keyword: "anito-cel vs Carvykti", title: "Anito-cel vs Carvykti: FDA Evidence, Safety & Sales Outlook", description: "Compare publicly reported anito-cel and Carvykti myeloma clinical evidence, response durability and safety signals, with an illustrative sales outlook.", related: ["in-vivo-car-t-clinical-results-2026", "lentiviral-vector-manufacturing", "qbd-vs-speed"] },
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
