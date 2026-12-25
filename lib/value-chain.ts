export type Resource = { title: string; href: string; kind: "Directory" | "Article" | "Tool" | "Tracker" | "Intelligence" | "Guide" };
export type ChainStage = { id: string; title: string; short: string; summary: string; offerings: string[]; resources: Resource[]; coverage: string; };
export const stages: ChainStage[] = [
  {
    id: "design", title: "Vector design & engineering", short: "Design, IP and platform selection",
    summary: "The design and intellectual-property landscape shapes therapeutic intent, platform choices and the downstream development program.",
    offerings: ["Vector design and engineering services", "Platform licensing and intellectual property", "Targeting and therapeutic platform developers"],
    resources: [{title:"Lentiviral vector manufacturing guide",href:"/articles/lentiviral-vector-manufacturing",kind:"Guide"},{title:"In vivo CAR-T clinical results",href:"/articles/in-vivo-car-t-clinical-results-2026",kind:"Article"}],
    coverage: "Technical and clinical coverage available. Dedicated design and licensing directory not yet published.",
  },
  {
    id: "materials", title: "Raw materials", short: "Plasmids, cell banks and reagents",
    summary: "Raw material sourcing connects manufacturers with plasmid DNA providers, cell culture materials and other qualified inputs.",
    offerings: ["GMP plasmid DNA", "Cell lines and cell banking services", "Media, supplements and reagent suppliers", "Single-use materials and consumables"],
    resources: [{title:"GMP plasmid DNA suppliers",href:"/directory/gmp-plasmid-dna-suppliers",kind:"Directory"},{title:"LVV upstream suppliers",href:"/directory/lvv-upstream-suppliers",kind:"Directory"}],
    coverage: "Plasmid and upstream product directories live. Dedicated cell bank and consumables directories not yet published.",
  },
  {
    id: "upstream", title: "Upstream manufacturing", short: "Cell culture and production platform",
    summary: "The upstream segment includes production equipment, cell culture products and related manufacturing services.",
    offerings: ["Cell culture media and supplements", "Transfection reagents and enhancers", "Bioreactors and cell retention systems", "Upstream equipment and consumables"],
    resources: [{title:"LVV upstream suppliers",href:"/directory/lvv-upstream-suppliers",kind:"Directory"},{title:"LVV upstream manufacturing",href:"/articles/lvv-upstream-manufacturing",kind:"Article"},{title:"Global LVV CDMO directory",href:"/directory/lentiviral-vector-cdmo",kind:"Directory"}],
    coverage: "Dedicated upstream supplier directory and technical coverage available.",
  },
  {
    id: "downstream", title: "Downstream manufacturing", short: "Clarification, purification and filtration",
    summary: "Downstream suppliers provide separation, purification and filtration products and systems, together with supporting services.",
    offerings: ["Clarification filters and centrifugation equipment", "Chromatography membranes, resins and columns", "Nuclease suppliers", "TFF equipment, membranes and controllers"],
    resources: [{title:"LVV downstream suppliers",href:"/directory/lvv-downstream-suppliers",kind:"Directory"},{title:"Downstream purification platforms",href:"/articles/lvv-downstream-purification-platforms",kind:"Article"},{title:"Global LVV CDMO directory",href:"/directory/lentiviral-vector-cdmo",kind:"Directory"}],
    coverage: "Dedicated downstream supplier directory and technical coverage available.",
  },
  {
    id: "drug-product", title: "Drug product & fill-finish", short: "Formulation, packaging and release",
    summary: "Drug product services cover final product presentation, filling, container-closure systems, packaging and release interfaces.",
    offerings: ["Formulation and fill-finish services", "Aseptic filling equipment", "Container-closure and packaging suppliers"],
    resources: [{title:"Global LVV CDMO directory",href:"/directory/lentiviral-vector-cdmo",kind:"Directory"},{title:"Lentiviral vector manufacturing guide",href:"/articles/lentiviral-vector-manufacturing",kind:"Guide"}],
    coverage: "CDMO and manufacturing resources available. Dedicated fill-finish directory not yet published.",
  },
  {
    id: "distribution", title: "Storage & distribution", short: "Cold chain and supply logistics",
    summary: "Supply chain services support storage, transport, inventory visibility and traceability between manufacturing and clinical sites.",
    offerings: ["Temperature-controlled logistics", "Storage and warehousing", "Inventory and traceability systems"],
    resources: [{title:"Lentiviral vector manufacturing guide",href:"/articles/lentiviral-vector-manufacturing",kind:"Guide"}],
    coverage: "General manufacturing coverage available. Dedicated logistics directory not yet published.",
  },
  {
    id: "therapy", title: "Therapeutic development", short: "Ex vivo and in vivo applications",
    summary: "Therapeutic developers and clinical programs create demand for LVV manufacturing, testing, supply partnerships and related services.",
    offerings: ["Ex vivo cell and gene therapy developers", "In vivo CAR-T developers", "Clinical pipeline and competitive intelligence"],
    resources: [{title:"In vivo CAR-T clinical tracker",href:"/tracker",kind:"Tracker"},{title:"In vivo CAR-T clinical results",href:"/articles/in-vivo-car-t-clinical-results-2026",kind:"Article"},{title:"Corporate intelligence",href:"/intelligence",kind:"Intelligence"}],
    coverage: "Clinical tracker and corporate intelligence available. Dedicated therapeutic developer directory not yet published.",
  },
  {
    id: "commercialization", title: "Commercialization & access", short: "Delivery, reimbursement and markets",
    summary: "Commercial success depends on reliable supply, product differentiation, clinical adoption, access and sustainable economics.",
    offerings: ["Commercial manufacturing partnerships", "Market access and reimbursement services", "Healthcare delivery and commercialization intelligence"],
    resources: [{title:"LVV manufacturing COGS calculator",href:"/tools/lvv-cogs-calculator",kind:"Tool"},{title:"Anito-cel vs Carvykti commercial outlook",href:"/articles/anito-cel-vs-carvykti",kind:"Article"}],
    coverage: "Cost and commercial intelligence available. Dedicated market-access directory not yet published.",
  },
];
export const crossCutting: ChainStage[] = [
  {
    id: "analytics", title: "Analytical & quality assurance", short: "Testing, characterization and quality",
    summary: "Analytical development, testing and quality assurance support evidence-based decisions throughout development, manufacturing and release.",
    offerings: ["Analytical instruments and testing laboratories", "Assay development services", "Quality control and quality management systems"],
    resources: [{title:"FDA potency assurance guidance",href:"/articles/fda-potency-assurance-in-vivo-car-t",kind:"Article"},{title:"Beyond functional titer",href:"/articles/beyond-functional-titer",kind:"Article"},{title:"LVV technical glossary",href:"/glossary",kind:"Guide"}],
    coverage: "Analytical articles available. Dedicated analytical and testing supplier directory not yet published.",
  },
  {
    id: "cmc", title: "CMC & regulatory strategy", short: "Development readiness and governance",
    summary: "CMC and regulatory services coordinate manufacturing readiness, quality evidence, technology transfer, documentation and lifecycle management.",
    offerings: ["CMC strategy and regulatory consulting", "Technology transfer and manufacturing readiness", "Quality systems and comparability support"],
    resources: [{title:"Manufacturing and CMC guide",href:"/articles/lentiviral-vector-manufacturing",kind:"Guide"},{title:"Technology transfer risks",href:"/articles/tech-transfer-destroys-car-t-startups",kind:"Article"},{title:"QbD versus speed",href:"/articles/qbd-vs-speed",kind:"Article"}],
    coverage: "CMC and technology transfer articles available. Dedicated service-provider directory not yet published.",
  },
  {
    id: "cdmo", title: "CDMOs & manufacturing partners", short: "Outsourcing across the production lifecycle",
    summary: "Contract development and manufacturing organizations can provide services spanning multiple manufacturing stages, with capability and quality varying by site and program.",
    offerings: ["Contract development and manufacturing", "Manufacturing capacity and site intelligence", "Supplier selection and sourcing"],
    resources: [{title:"Global LVV CDMO directory",href:"/directory/lentiviral-vector-cdmo",kind:"Directory"},{title:"CDMO selection scorecard",href:"/tools/cdmo-scorecard",kind:"Tool"},{title:"All supplier directories",href:"/directory/suppliers",kind:"Directory"}],
    coverage: "Global CDMO directory, regional filters and selection scorecard available.",
  },
];
