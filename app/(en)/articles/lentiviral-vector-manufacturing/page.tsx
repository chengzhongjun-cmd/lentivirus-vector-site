import { articleMetadata } from "@/lib/search-content";
import { ArticleSeo } from "@/components/SeoMarkup";
import Link from "next/link";
import { findArticle } from "@/lib/editorial";

const slug = "lentiviral-vector-manufacturing";
const url = "/articles/" + slug;
const article = findArticle(slug)!;
export const metadata = articleMetadata("lentiviral-vector-manufacturing");

function Comparison({ rows }: { rows: string[][] }) {
  const [header, ...body] = rows;
  return (
    <div className="my-7 overflow-x-auto rounded-xl border border-slate-200 [overflow-wrap:anywhere]">
      <table className="m-0 w-full text-left text-sm leading-6">
        <thead className="bg-slate-900">
          <tr>
            {header.map((h) => (
              <th
                className="bg-slate-900 p-2 text-white sm:p-4"
                scope="col"
                key={h}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map(([label, ...cells]) => (
            <tr className="even:bg-slate-50" key={label}>
              <th
                scope="row"
                className="p-2 sm:p-4 align-top font-semibold text-slate-900"
              >
                {label}
              </th>
              {cells.map((c, i) => (
                <td className="p-2 sm:p-4 align-top" key={i}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const sources = [
  "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/chemistry-manufacturing-and-control-cmc-information-human-gene-therapy-investigational-new-drug",
  "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/considerations-development-chimeric-antigen-receptor-car-t-cell-products",
  "https://www.ema.europa.eu/en/scientific-guidelines/ich-q5e-biotechnological-biological-products-subject-changes-their-manufacturing-process-comparability-biotechnological-biological-products",
];
const sections = [
  {
    id: "summary",
    title: "Executive summary",
    content: (
      <>
        <p>
          Lentiviral vector (LVV) manufacturing has become a strategically
          important component of the cell and gene therapy industry. Its
          applications span approved CAR-T therapies, hematopoietic stem cell
          gene therapies and emerging in vivo cell engineering platforms.
        </p>
        <p>
          As the industry matures, the definition of manufacturing success is
          evolving. Commercial viability increasingly depends on product
          consistency, analytical confidence, regulatory readiness, supply
          reliability and manufacturing economics.
        </p>
        <p>
          The emergence of in vivo CAR-T introduces an additional dimension.
          When a vector becomes a directly administered therapeutic product, its
          relationship with patient safety and clinical performance becomes more
          immediate.
        </p>
        <p>
          Understanding these developments requires an integrated perspective
          across science, manufacturing, quality, regulation and business
          strategy.
        </p>
      </>
    ),
  },
  {
    id: "definition",
    title: "1. What is a lentiviral vector?",
    content: (
      <>
        <p>
          A lentiviral vector is a gene delivery vehicle derived from
          lentiviruses and engineered for therapeutic or research applications.
        </p>
        <p>
          Its ability to support stable genetic modification has made it an
          important technology in modern gene therapy.
        </p>
        <p>Major therapeutic applications include:</p>
        <ul>
          <li>Autologous CAR-T cell therapy</li>
          <li>Genetically modified hematopoietic stem cell therapy</li>
          <li>Investigational allogeneic cell therapy</li>
          <li>Investigational in vivo CAR-T therapy</li>
          <li>Other emerging gene and cell engineering applications</li>
        </ul>
        <p>
          The commercial success of several ex vivo gene therapies has
          established LVV as an important industrial technology. However, the
          manufacturing and regulatory expectations associated with different
          therapeutic applications can vary considerably.
        </p>
      </>
    ),
  },
  {
    id: "importance",
    title: "2. Why lentiviral vector manufacturing matters",
    content: (
      <>
        <p>
          The strategic importance of LVV manufacturing extends beyond the
          vector itself.
        </p>
        <p>
          For an ex vivo CAR-T developer, vector supply can influence
          manufacturing capacity, clinical enrollment, technology transfer
          timelines and commercial product availability.
        </p>
        <p>
          For an in vivo CAR-T developer, vector manufacturing is closely
          connected to the development of the administered therapeutic product.
        </p>
        <p>
          These relationships make vector manufacturing a significant
          consideration in corporate strategy, investment decisions and clinical
          development planning.
        </p>
        <Comparison
          rows={[
            ["Business dimension", "Strategic importance"],
            [
              "Clinical development",
              "Availability of investigational material",
            ],
            [
              "Commercialization",
              "Reliable supply and predictable manufacturing capacity",
            ],
            [
              "Regulatory approval",
              "Confidence in product quality and consistency",
            ],
            [
              "Financial performance",
              "Manufacturing cost and capital efficiency",
            ],
            [
              "Business development",
              "Platform maturity and technology ownership",
            ],
            ["Patient access", "Supply continuity and treatment affordability"],
          ]}
        />
        <p>
          Manufacturing capability can therefore become a source of competitive
          differentiation.
        </p>
      </>
    ),
  },
  {
    id: "landscape",
    title: "3. The LVV manufacturing landscape",
    content: (
      <>
        <p>
          The industrial ecosystem surrounding lentiviral vectors includes
          biotechnology companies, pharmaceutical manufacturers, contract
          development and manufacturing organizations (CDMOs), analytical
          service providers, equipment manufacturers and raw material suppliers.
        </p>
        <p>
          Each participant contributes to a different aspect of
          commercialization.
        </p>
        <Comparison
          rows={[
            ["Industry participant", "Primary responsibility"],
            [
              "Therapeutic developers",
              "Product strategy and clinical development",
            ],
            [
              "Vector manufacturers",
              "Manufacturing operations and product supply",
            ],
            ["CDMOs", "Contract development and manufacturing services"],
            [
              "Raw material suppliers",
              "Material supply and supporting documentation",
            ],
            [
              "Analytical laboratories",
              "Product characterization and testing services",
            ],
            ["Quality organizations", "Quality oversight and disposition"],
            [
              "Regulatory authorities",
              "Evaluation of safety, quality and efficacy",
            ],
          ]}
        />
        <p>
          A mature manufacturing organization must coordinate these participants
          while maintaining clear accountability throughout the product
          lifecycle.
        </p>
      </>
    ),
  },
  {
    id: "maturity",
    title: "4. Manufacturing maturity across clinical development",
    content: (
      <>
        <p>
          One of the most important strategic questions for gene therapy
          companies is how much manufacturing investment is appropriate at each
          stage of development.
        </p>
        <p>
          Early-stage biotechnology companies face pressure to demonstrate
          clinical proof of concept while conserving capital. Commercial-stage
          organizations face increasing expectations around reproducibility,
          supply continuity and lifecycle management.
        </p>
        <Comparison
          rows={[
            [
              "Development stage",
              "Primary business objective",
              "Manufacturing management focus",
            ],
            [
              "Preclinical",
              "Establish therapeutic rationale",
              "Technology feasibility and risk identification",
            ],
            [
              "Phase I",
              "Establish initial clinical safety",
              "Clinical supply and regulatory readiness",
            ],
            [
              "Phase II",
              "Evaluate therapeutic activity",
              "Product understanding and consistency",
            ],
            [
              "Phase III",
              "Generate pivotal clinical evidence",
              "Commercial readiness and organizational maturity",
            ],
            [
              "Commercial",
              "Maintain patient access",
              "Supply reliability and lifecycle management",
            ],
          ]}
        />
        <p>
          These priorities are illustrative. Actual expectations depend on the
          product, development history, regulatory pathway and applicable
          jurisdiction.
        </p>
      </>
    ),
  },
  {
    id: "quality",
    title: "5. Product quality and analytical confidence",
    content: (
      <>
        <p>
          Lentiviral vectors are complex biological products. Their quality
          cannot be fully represented by a single numerical measurement.
        </p>
        <p>
          This creates challenges for scientists, regulatory professionals and
          investors attempting to interpret manufacturing claims across
          companies.
        </p>
        <p>
          A reported improvement in a particular analytical measurement may have
          limited significance without understanding the broader evidence
          supporting that claim.
        </p>
        <p>
          Several questions are particularly important when reviewing public
          disclosures:
        </p>
        <ul>
          <li>What does the reported measurement actually represent?</li>
          <li>Is the measurement comparable across different organizations?</li>
          <li>How much uncertainty surrounds the reported result?</li>
          <li>
            Is the evidence derived from research, clinical development or
            commercial manufacturing?
          </li>
          <li>
            Has the relationship between the measurement and clinical
            performance been established?
          </li>
        </ul>
        <p>
          The FDA’s guidance on human gene therapy IND submissions emphasizes
          the importance of CMC information supporting product safety, identity,
          quality, purity and strength, including potency.{" "}
          <a
            href={sources[0]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open reference 1 in a new tab"
          >
            <sup>[1]</sup>
          </a>
        </p>
        <p>
          For industry observers, this provides an important reminder that
          isolated manufacturing performance claims should be interpreted within
          their scientific and regulatory context.
        </p>
      </>
    ),
  },
  {
    id: "car-t",
    title: "6. Ex vivo versus in vivo CAR-T manufacturing",
    content: (
      <>
        <p>
          The transition from ex vivo to in vivo CAR-T represents a potentially
          significant change in the industry’s manufacturing and commercial
          architecture.
        </p>
        <p>
          Traditional autologous CAR-T therapy depends on patient-specific cell
          manufacturing. Emerging in vivo approaches seek to generate
          therapeutic cells directly within the patient.
        </p>
        <Comparison
          rows={[
            ["Dimension", "Ex vivo CAR-T", "In vivo CAR-T"],
            [
              "Administered therapeutic product",
              "Genetically modified cells",
              "Gene delivery product",
            ],
            [
              "Manufacturing model",
              "Often patient-specific",
              "Potentially standardized inventory",
            ],
            [
              "Patient logistics",
              "Cell collection and treatment coordination",
              "Potentially simplified administration",
            ],
            [
              "Supply chain",
              "Individualized product management",
              "Potential batch-based distribution",
            ],
            [
              "Commercial model",
              "Specialized manufacturing network",
              "Potential centralized product supply",
            ],
            [
              "Clinical maturity",
              "Multiple approved products",
              "Investigational",
            ],
            [
              "Long-term evidence",
              "Established for several products",
              "Still developing",
            ],
          ]}
        />
        <p>
          The potential commercial advantages of in vivo CAR-T are substantial.
          However, clinical durability, safety, manufacturing consistency and
          regulatory acceptance remain important uncertainties.
        </p>
      </>
    ),
  },
  {
    id: "economics",
    title: "7. The economics of lentiviral vector manufacturing",
    content: (
      <>
        <p>
          Manufacturing cost remains an important consideration in the
          commercial development of cell and gene therapies.
        </p>
        <p>
          A comprehensive economic assessment should account for both direct
          expenditures and indirect organizational costs.
        </p>
        <h3>Major manufacturing cost categories</h3>
        <Comparison
          rows={[
            ["Cost category", "Examples"],
            ["Raw materials", "Purchased biological materials and consumables"],
            ["Labor", "Manufacturing, engineering and technical support"],
            ["Facilities", "Capital investment, maintenance and utilities"],
            ["Quality control", "Testing and laboratory operations"],
            ["Quality assurance", "Documentation, oversight and compliance"],
            [
              "Supply chain",
              "Storage, transportation and inventory management",
            ],
            [
              "Manufacturing failures",
              "Lost materials, investigations and schedule delays",
            ],
            [
              "Technology transfer",
              "Receiving-site implementation and organizational resources",
            ],
            [
              "Regulatory activities",
              "Submission preparation and lifecycle commitments",
            ],
          ]}
        />
        <h3>The hidden cost of manufacturing uncertainty</h3>
        <p>
          Two organizations may report similar manufacturing expenditures while
          experiencing substantially different commercial outcomes.
        </p>
        <p>
          Differences in schedule adherence, quality investigations, supply
          interruptions, inventory requirements and capacity utilization can
          significantly influence the overall economics.
        </p>
        <p>
          For biotechnology executives, the relevant financial question is how
          much it costs to maintain a dependable supply of commercially
          acceptable material throughout the product lifecycle.
        </p>
        <p>
          This perspective becomes particularly important when evaluating
          competing therapeutic platforms.
        </p>
      </>
    ),
  },
  {
    id: "outsourcing",
    title: "8. In-house manufacturing versus CDMO outsourcing",
    content: (
      <>
        <p>
          The decision to establish internal manufacturing capabilities or
          partner with a CDMO represents a major capital allocation decision.
        </p>
        <Comparison
          rows={[
            ["Decision factor", "In-house manufacturing", "CDMO outsourcing"],
            [
              "Initial capital investment",
              "Generally higher",
              "Generally lower",
            ],
            [
              "Organizational control",
              "Greater direct control",
              "Shared contractual control",
            ],
            [
              "Specialized expertise",
              "Requires internal recruitment",
              "Potential access to established teams",
            ],
            [
              "Capacity flexibility",
              "Dependent on internal infrastructure",
              "Dependent on partner availability",
            ],
            [
              "Intellectual property",
              "Greater internal ownership potential",
              "Requires careful contractual management",
            ],
            ["Fixed-cost exposure", "Higher", "Potentially lower"],
            [
              "Long-term strategic independence",
              "Potentially greater",
              "Dependent on partnership structure",
            ],
          ]}
        />
        <p>
          A hybrid model may also be appropriate, particularly for organizations
          with multiple clinical programs and evolving commercial requirements.
        </p>
        <p>
          The optimal choice depends on expected demand, available capital,
          internal capabilities, competitive differentiation and long-term
          portfolio strategy.
        </p>
      </>
    ),
  },
  {
    id: "transfer",
    title: "9. Technology transfer and commercialization risk",
    content: (
      <>
        <p>
          Technology transfer is one of the most consequential transitions in
          the development of a gene therapy product.
        </p>
        <p>
          Scientific knowledge generated within a development organization must
          remain accessible and interpretable when responsibility moves across
          facilities, teams or corporate boundaries.
        </p>
        <p>Common organizational challenges include:</p>
        <ul>
          <li>Unclear ownership and decision-making authority.</li>
          <li>Incomplete documentation of historical development decisions.</li>
          <li>Loss of institutional knowledge.</li>
          <li>
            Misaligned expectations between development and manufacturing
            organizations.
          </li>
          <li>Insufficient visibility into commercial readiness.</li>
          <li>
            Weak communication between technical, quality and regulatory
            functions.
          </li>
        </ul>
        <p>
          These challenges can translate into delayed milestones, additional
          expenditure and reduced confidence among investors and commercial
          partners.
        </p>
      </>
    ),
  },
  {
    id: "regulation",
    title: "10. Regulatory considerations",
    content: (
      <>
        <p>
          The regulatory framework for gene therapy manufacturing continues to
          evolve alongside scientific innovation.
        </p>
        <p>
          Several authoritative documents provide important context for industry
          professionals.
        </p>
        <Comparison
          rows={[
            ["Regulatory document", "Relevance"],
            [
              "FDA Human Gene Therapy CMC Guidance, 2020",
              "CMC information supporting IND applications",
            ],
            [
              "FDA CAR-T Cell Products Guidance, 2024",
              "Product development and regulatory considerations",
            ],
            ["ICH Q5E", "Comparability following manufacturing changes"],
          ]}
        />
        <p>
          FDA’s January 2024 final CAR-T guidance addresses considerations
          relevant to the development of CAR-T cell products. Emerging
          therapeutic modalities may require additional product-specific
          regulatory discussions.{" "}
          <a
            href={sources[1]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open reference 2 in a new tab"
          >
            <sup>[2]</sup>
          </a>
        </p>
        <p>
          ICH Q5E establishes a framework for evaluating the comparability of
          biological products following manufacturing changes, with emphasis on
          potential implications for quality, safety and efficacy.{" "}
          <a
            href={sources[2]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open reference 3 in a new tab"
          >
            <sup>[3]</sup>
          </a>
        </p>
        <p>
          For development organizations, regulatory strategy should remain
          closely connected to manufacturing investment decisions and commercial
          planning.
        </p>
      </>
    ),
  },
  {
    id: "ai",
    title:
      "11. The role of artificial intelligence in LVV manufacturing management",
    content: (
      <>
        <p>
          Artificial intelligence is creating opportunities to improve how
          scientific and manufacturing organizations manage information.
        </p>
        <p>Near-term applications include:</p>
        <Comparison
          rows={[
            ["AI application", "Potential business value"],
            [
              "Scientific literature monitoring",
              "Faster identification of emerging developments",
            ],
            [
              "Regulatory intelligence",
              "Improved visibility into regulatory changes",
            ],
            ["Document classification", "Reduced administrative workload"],
            ["Knowledge management", "Preservation of institutional expertise"],
            [
              "Supplier documentation review",
              "Earlier identification of missing evidence",
            ],
            [
              "Competitive intelligence",
              "Structured monitoring of industry developments",
            ],
            [
              "Technology transfer documentation",
              "Improved information accessibility",
            ],
          ]}
        />
        <p>
          The commercial value of these systems will depend on their
          reliability, traceability, data governance and integration with
          existing organizational responsibilities.
        </p>
        <p>
          Human accountability remains particularly important in regulated
          environments.
        </p>
      </>
    ),
  },
  {
    id: "conclusion",
    title: "Conclusion",
    content: (
      <>
        <p>
          Lentiviral vector manufacturing occupies a central position in the
          evolution of cell and gene therapy.
        </p>
        <p>
          The next stage of industry development will require deeper integration
          of scientific knowledge, regulatory strategy, manufacturing economics
          and commercial execution.
        </p>
        <p>
          For therapeutic developers, manufacturing maturity can influence the
          probability of successful commercialization. For suppliers and CDMOs,
          the evolving landscape creates opportunities to address emerging
          industry needs. For investors, manufacturing readiness provides an
          important additional dimension for evaluating therapeutic companies.
        </p>
        <p className="border-l-4 border-teal-700 bg-teal-50 p-5 font-semibold text-teal-950">
          The ultimate measure of manufacturing success is the ability to
          deliver consistent, clinically meaningful and economically sustainable
          therapies to patients.
        </p>
      </>
    ),
  },
  {
    id: "references",
    title: "References",
    content: (
      <>
        <ol>
          <li id="ref-1">
            <a href={sources[0]} target="_blank" rel="noopener noreferrer">
              FDA — Chemistry, Manufacturing, and Control Information for Human
              Gene Therapy INDs
            </a>
          </li>
          <li id="ref-2">
            <a href={sources[1]} target="_blank" rel="noopener noreferrer">
              FDA — Considerations for the Development of CAR-T Cell Products
            </a>
          </li>
          <li id="ref-3">
            <a href={sources[2]} target="_blank" rel="noopener noreferrer">
              ICH Q5E — Comparability of Biotechnological/Biological Products
            </a>
          </li>
        </ol>
        <p className="text-sm italic text-slate-600">
          This educational overview does not provide a manufacturing protocol or
          product-specific regulatory advice.
        </p>
      </>
    ),
  },
];

const reading: Record<string, string[]> = {
  landscape: [
    "lvv-upstream-manufacturing",
    "lvv-downstream-purification-platforms",
  ],
  maturity: ["qbd-vs-speed"],
  quality: ["beyond-functional-titer"],
  "car-t": ["in-vivo-car-t-clinical-results-2026", "tracker"],
  transfer: ["tech-transfer-destroys-car-t-startups"],
};
const labels = [
  "Executive summary",
  "What is an LVV?",
  "Why manufacturing matters",
  "Industry landscape",
  "Clinical development",
  "Product quality",
  "Ex vivo vs. in vivo CAR-T",
  "Manufacturing economics",
  "In-house vs. CDMO",
  "Technology transfer",
  "Regulatory considerations",
  "AI in manufacturing",
  "Conclusion",
  "References",
];
function Contents() {
  return (
    <nav
      aria-label="In this guide"
      className="border-l border-slate-200 pl-4 text-sm"
    >
      {sections.map(({ id }, i) => (
        <a
          key={id}
          href={"#" + id}
          className="flex gap-2 py-1.5 text-slate-700 hover:text-teal-800 hover:underline"
        >
          <span
            aria-hidden="true"
            className="w-5 shrink-0 font-mono text-xs leading-5 text-teal-700"
          >
            {i > 0 && i < 12 ? String(i).padStart(2, "0") : "•"}
          </span>
          {labels[i]}
        </a>
      ))}
    </nav>
  );
}
function FurtherReading({ id }: { id: string }) {
  if (!reading[id]) return null;
  return (
    <aside className="mt-6 rounded-xl border border-teal-100 bg-teal-50/60 px-5 py-4">
      <p className="text-xs font-bold uppercase tracking-widest text-teal-800">
        Related reading
      </p>
      {reading[id].map((key) => {
        const item =
          key === "tracker"
            ? { title: "In Vivo CAR-T Clinical & Platform Tracker" }
            : findArticle(key)!;
        return (
          <Link
            key={key}
            href={key === "tracker" ? "/tracker" : "/articles/" + key}
            className="flex items-center justify-between gap-4 border-b border-teal-100 py-3 font-semibold leading-6 text-teal-900 last:border-0 last:pb-1 hover:text-teal-700"
          >
            <span className="underline decoration-teal-600 underline-offset-4">
              {item.title}
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        );
      })}
    </aside>
  );
}
export default function Page() {
  return (
    <main
      id="guide-top"
      className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14"
    >
    <ArticleSeo slug="lentiviral-vector-manufacturing" />
      <article>
        <div className="border-b border-slate-200 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm font-semibold text-teal-800">
            <span className="border-l-4 border-teal-600 pl-3 text-xs uppercase tracking-widest">
              {article.category}
            </span>
            <Link href={"/zh" + url} className="underline underline-offset-4">
              中文摘要
            </Link>
          </div>
          <h1 className="mt-6 text-balance text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600 sm:text-xl">
            From clinical development to commercial manufacturing, understanding
            the scientific, regulatory and economic challenges shaping the next
            generation of gene delivery.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
            <Link
              href="/about"
              className="font-semibold text-teal-800 underline underline-offset-4"
            >
              LentivirusVector.com editorial team
            </Link>
            <time dateTime={article.date ?? undefined}>December 20, 2026</time>
            <span>8 min read</span>
          </div>
        </div>
        <details className="mt-5 rounded-lg bg-slate-50 p-4 lg:hidden">
          <summary className="cursor-pointer font-semibold text-teal-900">
            In this guide
          </summary>
          <div className="mt-3">
            <Contents />
          </div>
        </details>
        <div className="grid items-start gap-10 pt-7 lg:grid-cols-[15rem_minmax(0,1fr)] lg:pt-10">
          <div className="sticky top-28 hidden max-h-[calc(100vh-8rem)] overflow-y-auto lg:block">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-600">
              In this guide
            </p>
            <Contents />
          </div>
          <div className="min-w-0 max-w-3xl">
            {sections.map(({ id, title, content }, i) => (
              <section key={id} className="mb-9 border-b border-slate-200 pb-9">
                <h2
                  id={id}
                  className="mb-5 flex items-start gap-3 text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl"
                >
                  {i > 0 && i < 12 && (
                    <span className="mt-1 rounded-md bg-teal-800 px-2 py-1 font-mono text-base text-white">
                      {String(i).padStart(2, "0")}
                    </span>
                  )}
                  <span>{title.replace(/^\d+\. /, "")}</span>
                </h2>
                <div className="space-y-4 text-base leading-7 text-slate-700 sm:text-lg sm:leading-8 [&_h3]:pt-3 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-slate-900 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-2 [&_li::marker]:text-teal-700 [&_a]:font-semibold [&_a]:text-teal-800 [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-teal-600">
                  {content}
                </div>
                <FurtherReading id={id} />
              </section>
            ))}
            <div className="flex flex-wrap items-center gap-5 text-sm font-semibold text-teal-800">
              <Link
                href="#newsletter"
                className="rounded-lg bg-slate-900 px-4 py-3 text-white"
              >
                Subscribe for new analyses
              </Link>
              <Link href="/tools" className="underline">
                LVV manufacturing tools
              </Link>
              <Link href="/directory/lentiviral-vector-cdmo" className="underline">Global lentivirus CDMO directory</Link>
              <Link href="/tools/lvv-cogs-calculator" className="underline">LVV cost calculator</Link>
              <Link href="/glossary" className="underline">Technical glossary</Link>
              <Link href="/collaborate" className="underline">
                Contact the team
              </Link>
              <a href="#guide-top" className="underline">
                Back to top ↑
              </a>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
