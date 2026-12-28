import { publicUnknown, publicEvidenceBasis, stageLabel, trackRecordLabel } from "./supplier-editorial";
/** Curated, public-source capabilities. No inference from generic viral-vector equipment.
 *  "Offered" and "clinical/commercial service" do not establish a released batch or site availability.
 */
export type Capability = {
  platform?: ("Suspension" | "Adherent" | "Fixed-bed" | "Stable producer")[];
  lvvScaleL?: number;
  scaleNote?: string;
  stages?: ("Clinical" | "Commercial")[];
  stageNote?: string;
  plasmid?: boolean;
  fillFinish?: boolean;
  integrationNote?: string;
  update?: string;
  sources?: string[];
  checked?: string;
  processServices?: string;
  annualCapacity?: string;
  facilityCapacity?: string;
  experience?: string;
  experienceLevel?: "GMP production" | "Named clinical program" | "Commercial supply";
  intelligenceChecked?: string;
};
const checked = "2026-12-25";
export const capabilities: Record<string, Capability> = {
  "us-org-1002": {platform:["Suspension"],lvvScaleL:200,scaleNote:"50 and 200 L GMP LVV offering; confirm facility-specific working volume.",fillFinish:true,integrationNote:"In-house GMP fill/finish; synthetic DNA alternative is not GMP pDNA manufacture.",sources:["https://artisbiosolutions.com/lvv-delivery/"],checked},
  "us-org-1007": {platform:["Suspension","Adherent","Fixed-bed","Stable producer"],lvvScaleL:500,scaleNote:"LVV stirred-tank platform advertised up to 500 L; confirm current Fishers GMP allocation.",sources:["https://www.genezen.com/gmp-viral-vector-manufacturing-solutions/lentivirus-manufacturing/"],checked},
  "us-org-1008": {platform:["Suspension","Adherent"],lvvScaleL:250,scaleNote:"Xcite platform reported scalable to 250 L for GMP transfer; not evidence of a released 250 L batch.",stages:["Clinical","Commercial"],stageNote:"Company reports clinical and commercial LVV GMP manufacture; confirm site and schedule.",sources:["https://www.lonza.com/specialized-modalities/cell-and-gene/viral-vectors/lentiviral-vector","https://www.lonza.com/knowledge-center/cellgene/post/large-scale-high-titer-lentiviral-transient-transfection"],checked},
  "us-org-1012": {platform:["Suspension","Adherent","Stable producer"],scaleNote:"Philadelphia center advertises suspension up to 1,000 L across LVV/AAV; LVV-specific maximum not established in reviewed public sources.",stages:["Clinical","Commercial"],stageNote:"Network advertises early clinical through commercial GMP vector services; specific LVV releases not established in reviewed public sources.",fillFinish:true,integrationNote:"Integrated fill-finish and plasmid engineering offered; confirm GMP plasmid production location.",sources:["https://minaris.com/viral-vector-gene-therapies/","https://minaris.com/viral-vector-cdmo-services-overview/","https://minaris.com/all-viral-vector-services/viral-vector-gmp-manufacturing/"],checked},
  "us-org-1004": {scaleNote:"2,000 L disclosure applies to AAV; LVV-specific maximum not established in reviewed public sources.",sources:["https://catalent.com/pharma/cell-gene-therapy/gene-therapy/manufacturing/viral-vector-manufacturing"],checked},
  "us-org-1010": {update:"Nov 2026: announced Carlsbad sale to Lonza; closing targeted mid-2027, subject to conditions. Reconfirm ownership.",},
  "us-org-1013": {update:"2024 Bedford LVV transfer; Feb 2026 agreement identifies Durham for future manufacturing. Verify readiness and release history."},
  "us-org-1014": {plasmid:true,integrationNote:"Hopewell facility announced for GMP plasmid and LVV; confirm operational LVV scope.",sources:["https://www.probiocdmo.com/news/hopewell-plasmid-viral-vector-facility-cell-gene-therapy"],checked,update:"June 2025: Hopewell opening announcement included LVV among intended platforms; utilization not identified in reviewed disclosures."},
  "us-org-1015": {update:"May 2026: GI Partners announced completion of acquisition and formation of Rose BioSolutions."},
  "asia-probio": {platform:["Suspension","Adherent"],lvvScaleL:200,scaleNote:"200 L LVV suspension platform; confirm China site-specific allocation.",stages:["Clinical","Commercial"],stageNote:"Clinical supply and commercial service advertised; verify commercial release experience.",plasmid:true,integrationNote:"GMP plasmid manufacturing advertised; confirm whether LVV final fill-finish is included. Plasmid filling is not LVV filling.",sources:["https://www.probiocdmo.com/cell-therapy/lvv/gmp-manufacturing","https://www.probiocdmo.com/resources/resource-library/gmp-plasmid-manufacturing","https://www.probiocdmo.com/cell-therapy/lvv/lentiviral-vector-pc-pv"],checked},
  "asia-obio": {platform:["Suspension","Adherent"],scaleNote:"50–2,000 L across viral-vector infrastructure; LVV maximum not identified in reviewed disclosures.",sources:["https://www.obio-tech.com/CDMO1/333"],checked},
  "asia-porton": {platform:["Suspension","Adherent"],lvvScaleL:200,scaleNote:"Reported LVV maximum 200 L per batch; capacity and utilization not audited.",stages:["Clinical"],plasmid:true,fillFinish:true,integrationNote:"GMP plasmid and automated LVV fill-finish advertised; confirm co-location, grade, and program-specific allocation.",sources:["https://www.portonadvanced.com/cdmo-solutions/lentivirus","https://www.portonadvanced.com/cdmo-solutions/plasmid","https://www.portonadvanced.com/cdmo-solutions/gmp-manufacturing/"],checked},
  "asia-ubrigene": {platform:["Suspension"],stages:["Clinical"],stageNote:"Clinical GMP supply advertised; validate production site."},
  "asia-hillgene": {platform:["Suspension"],lvvScaleL:30,scaleNote:"Stated working production scale 2–30 L; reactor rated 5–50 L.",stages:["Clinical"],stageNote:"IND-enabling GMP service; confirm clinical lot release.",update:"Company reports entrusted CAR-T manufacturing license in 2022; verify current LVV scope."},
  "asia-vectorbuilder": {platform:["Suspension","Adherent"],lvvScaleL:200,scaleNote:"200 L LVV suspension disclosed in 2023 prospectus; broader vector scales not used for LVV filter.",stages:["Clinical"],plasmid:true,fillFinish:true,integrationNote:"GMP pDNA and viral-vector fill/finish advertised across provider network; confirm manufacturing location and quality grade.",sources:["https://en.vectorbuilder.com/about-us/about-vectorbuilder.html","https://en.vectorbuilder.com/gmp-manufacturing/virus-manufacturing.html","https://en.vectorbuilder.com/gmp-manufacturing/overview.html"],checked},
  "asia-wx-atu": {scaleNote:"50–500 L viral-vector facility; LVV-specific maximum not established in reviewed public sources."},
  "asia-xiji": {lvvScaleL:200,scaleNote:"Company-reported 200 L LVV service; confirm actual working volume."},
  "asia-tfbs": {lvvScaleL:50,scaleNote:"50 L early-stage line lists LVV; 500 L late-stage line is not confirmed for LVV.",stages:["Clinical"],update:"Zhubei facility opened in 2024; verify LVV-specific scope."},
  "asia-tcmc": {platform:["Suspension","Adherent"],stages:["Clinical"]},
  "asia-encell": {stages:["Clinical"],fillFinish:true,integrationNote:"DS/DP and filling services reported; verify LVV-specific aseptic configuration."},
  "asia-tbmc": {update:"March 2026 GMP site opening; August 2026 announced LVV development and manufacturing collaboration. Batch release not established in reviewed public sources."},
  "eu-oxb": {platform:["Suspension"],lvvScaleL:200,scaleNote:"50 and 200 L LVV platform/transfer evidence; larger 2,000 L group vector capacity cannot establish LVV-specific site scale.",stages:["Clinical","Commercial"],stageNote:"UK commercial LVV; French clinical GMP service; verify site-specific scope.",fillFinish:true,integrationNote:"Integrated fill-finish advertised at group level; verify site.",update:"2025 annual report describes LVV transfer to Lyon at 50 and 200 L.",sources:["https://oxb.com/cdmo/gmp-manufacturing/"],checked},
  "eu-virocell": {platform:["Suspension","Adherent"],lvvScaleL:50,scaleNote:"12–50 L offering.",stages:["Clinical"],stageNote:"Clinical-trial supply publicly reported."},
  "eu-agc": {platform:["Suspension","Adherent"],scaleNote:"Up to 2,000 L group viral-vector suspension; not Milan LVV-specific.",stages:["Clinical","Commercial"],stageNote:"Milan advertises clinical and commercial vector manufacturing including LVV; verify LVV product-specific releases."},
  "eu-vive": {platform:["Fixed-bed","Suspension"],scaleNote:"Fixed-bed 2.4–200 m² (not liters); suspension offering announced.",stages:["Clinical","Commercial"],stageNote:"Clinical and commercial-scale offering; confirm released commercial LVV batches.",update:"Reported addition of suspension processes; confirm available GMP scale."},
  "eu-sk": {lvvScaleL:200,scaleNote:"200 L clinical LVV collaboration; not evidence of released commercial LVV batches.",stages:["Clinical"],update:"2025 named 200 L LVV collaboration; new site's initial qualification batch was AAV, not LVV."},
  "eu-dinamiqs": {scaleNote:"20–1,000 L LVV/AAV facility; completed LVV-specific maximum unconfirmed.",fillFinish:true,integrationNote:"Integrated fill-finish advertised.",update:"Swissmedic viral-vector manufacturing license announced; verify current scope."},
  "eu-sctbio": {update:"ATMP GMP certificate renewal after March 2026 inspection reported; verify current certificate scope."},
  "eu-genevector": {stages:["Clinical"],stageNote:"Local clinical LVV supply documented; current site certificate not independently located."},
  "eu-probiogen": {lvvScaleL:200,scaleNote:"LVV stirred-tank offering up to 200 L; completed GMP batch release not established in reviewed public sources.",update:"November 2026 manufacturing authorization for viral vectors and vaccines; LVV release not established in reviewed public sources."},
  "eu-nhsbt": {stages:["Clinical"]},
  "eu-kcl": {stages:["Clinical"]},
  "eu-creatio": {stages:["Clinical"]},
};
/** Public intelligence reviewed 2026-12-28. Capacity is an advertised ceiling, not available slots.
 * Track record is provider-reported; scope is explicit and may be network-wide.
 */
const intelligence: Record<string, Capability> = {
  "us-org-1001": {
    "stages": [
      "Clinical"
    ],
    "processServices": "LVV Curator platform, process and analytical development, technology transfer; clinical-stage GMP offering.",
    "facilityCapacity": "16 modular cGMP suites across vector modalities (Columbus).",
    "experience": "500+ clinical batches company-wide across modalities; LVV-specific count and commercial releases not established in reviewed public sources.",
    "scaleNote": "Columbus facility offers up to 2,000 L across modalities; LVV-specific maximum not established in reviewed public sources.",
    "sources": [
      "https://www.andelynbio.com/news-media/andelyn-biosciences-launches-lvv-curator-platform",
      "https://www.andelynbio.com/facilities/andelyn-corporate-center"
    ]
  },
  "us-org-1002": {
    "processServices": "Process development, technology transfer, in-house analytical development and QC.",
    "experience": "Company reports GMP LVV manufacturing experience; team experience totals 40+ cumulative years across viral vectors. Batch count not identified in reviewed disclosures.",
    "experienceLevel": "GMP production",
    "sources": [
      "https://artisbiosolutions.com/lvv-delivery/"
    ]
  },
  "us-org-1005": {
    "platform": [
      "Suspension"
    ],
    "stages": [
      "Clinical"
    ],
    "processServices": "LentiPeak platform, process development, technology transfer, analytical development and QC release services.",
    "experience": "Company advertises GMP-ready LVV platform; completed GMP LVV batch count and commercial supply not identified in reviewed disclosures.",
    "sources": [
      "https://elevate.bio/lentiviral-vector-manufacturing/"
    ]
  },
  "us-org-1006": {
    "platform": [
      "Suspension",
      "Adherent",
      "Stable producer"
    ],
    "lvvScaleL": 200,
    "scaleNote": "Alameda provider advertises GMP LVV manufacturing up to 200 L; completed batch scale not identified in reviewed disclosures.",
    "stages": [
      "Clinical",
      "Commercial"
    ],
    "stageNote": "Clinical and commercial services advertised; released commercial LVV lots not established in reviewed public sources.",
    "fillFinish": true,
    "processServices": "Process/analytical development, technology transfer, formulation, fill-finish and QC release.",
    "facilityCapacity": "Seven GMP cleanroom suites for the Alameda facility; allocation not identified in reviewed disclosures.",
    "sources": [
      "https://www.genefab.com/in-vivo-lentiviral-manufacturing/",
      "https://www.genefab.com/expertise-lentiviral-vector.html"
    ]
  },
  "us-org-1008": {
    "processServices": "Process development, technology transfer, analytical services, GMP manufacturing.",
    "experienceLevel": "Commercial supply",
    "experience": "Provider reports 150–200 clinical/commercial LVV cGMP batches manufactured annually; Company reports Houston has commercial manufacturing approval for a gene therapy; approval is not a blanket LVV qualification. Product names and site-specific LVV breakdown not identified in reviewed disclosures.",
    "facilityCapacity": "Houston expanded footprint is designed for more than 200 viral-vector cGMP batches/year across modalities; not dedicated LVV capacity.",
    "sources": [
      "https://www.lonza.com/specialized-modalities/cell-and-gene/viral-vectors/lentiviral-vector",
      "https://www.lonza.com/about-us/our-locations/houston-tx-usa"
    ]
  },
  "us-org-1009": {
    "processServices": "GMP manufacturing and drug-substance release/stability testing; clinical supply offering.",
    "stages": [
      "Clinical"
    ],
    "facilityCapacity": "45,000 sq ft College Station multi-modality vector facility.",
    "sources": [
      "https://www.maticabio.com/services/gmp-production/"
    ]
  },
  "us-org-1011": {
    "stages": [
      "Clinical",
      "Commercial"
    ],
    "stageNote": "Provider identifies itself as commercial LVV supplier for TECELRA.",
    "scaleNote": "4–200 L disclosed for preclinical LVV only; GMP maximum not established in reviewed public sources.",
    "processServices": "Process characterization, regulatory support, preclinical and clinical/commercial manufacturing.",
    "experienceLevel": "Commercial supply",
    "experience": "Company identifies itself as a commercial LVV supplier for TECELRA. Provider reports 99% GMP batch success through 2025 (denominator not disclosed) and production of more than 100 GMP batches/year on its vector platform; site-specific throughput not stated.",
    "facilityCapacity": "Gaithersburg facility: 143,500 sq ft, including LVV manufacturing and fill rooms.",
    "sources": [
      "https://www.miltenyibioindustry.com/en/our-services/lentiviral-vector-services.html",
      "https://www.miltenyibioindustry.com/en/miltenyis-experience/speed-to-commercial-readiness-in-cgt.html",
      "https://www.miltenyibioindustry.com/en/global-facilities.html"
    ]
  },
  "us-org-1012": {
    "processServices": "Vector development, GMP manufacturing, testing, release and fill-finish at Philadelphia campus.",
    "experience": "7,500+ GMP batches across global CGT network; not LVV-specific or Philadelphia-specific.",
    "facilityCapacity": "60+ GMP cleanrooms across global network; Philadelphia campus includes vector and cell therapy production and testing.",
    "sources": [
      "https://minaris.com/global-footprint-for-local-manufacture/"
    ]
  },
  "us-org-1013": {
    "experience": "Group reports 340+ released LVV GMP batches; not US-site-specific. BMS agreement identifies Durham and Oxford with commencement subject to relevant approvals.",
    "stages": [
      "Clinical",
      "Commercial"
    ],
    "stageNote": "Group clinical and commercial offering; US commercial releases not established in reviewed public sources.",
    "scaleNote": "Group LVV service advertises 50–1,000 L; US-specific maximum not established in reviewed public sources.",
    "sources": [
      "https://oxb.com/viral-vectors/lentivirus/",
      "https://oxb.com/news/oxb-signs-new-multi-year-commercial-supply-agreement-with-bristol-myers-squibb/"
    ]
  },
  "us-org-1015": {
    "stages": [
      "Clinical",
      "Commercial"
    ],
    "stageNote": "Group advertises clinical and commercial LVV supply; completed LVV commercial releases not established in reviewed public sources.",
    "plasmid": true,
    "integrationNote": "GMP pDNA offered at Keele, UK; not co-located with Rockville LVV manufacturing.",
    "processServices": "Process and analytical development, GMP vector manufacturing and QC.",
    "facilityCapacity": "Rockville: eight production suites, including four GMP viral-vector suites; shared across modalities.",
    "sources": [
      "https://rosebiosolutions.com/cdmo",
      "https://rosebiosolutions.com/capabilities/viral-vector-manufacturing-services"
    ]
  },
  "us-org-1016": {
    "platform": [
      "Suspension",
      "Adherent",
      "Fixed-bed"
    ],
    "stages": [
      "Clinical",
      "Commercial"
    ],
    "stageNote": "Provider network reports experience with two commercially approved LVV products; Plainville-specific releases not identified in reviewed disclosures.",
    "scaleNote": "Network LVV service advertises 50–2,000 L; Plainville-specific maximum not confirmed.",
    "processServices": "Process development, analytical testing, aseptic GMP processing and regulatory support.",
    "experience": "Network LVV service reports 590+ GMP batches, including 70+ clinical and 510+ commercial/PPQ; two approved LVV products. Do not treat figures as Plainville-specific.",
    "experienceLevel": "Commercial supply",
    "sources": [
      "https://www.patheon.com/us/en/our-capabilities/advanced-therapies/viral-vector-manufacturing-services/lentiviral.html"
    ]
  },
  "us-org-1019": {
    "platform": [
      "Suspension"
    ],
    "stages": [
      "Clinical",
      "Commercial"
    ],
    "stageNote": "Clinical-grade and commercial-grade GMP vector services advertised; completed LVV batch-release evidence was not identified in this review.",
    "processServices": "Analytical development, GMP manufacturing, regulatory support.",
    "sources": [
      "https://vectorbiomed.com/services/"
    ]
  },
  "asia-probio": {
    "experienceLevel": "GMP production",
    "experience": "Company's China LVV service reports over 100 clinical GMP LVV batches and over 40 IND clearances; site allocation and release counts not identified in reviewed disclosures.",
    "processServices": "LVV process development, GMP production and regulatory support.",
    "sources": [
      "https://www.probiocdmo.cn/gct-clinical-gmp-lentiviralvector.html"
    ]
  },
  "asia-porton": {
    "annualCapacity": "100 LVV batches/year advertised; reported capacity ceiling; actual annual output and available slots not confirmed.",
    "experience": "Provider reports support for more than seven IND clearances; GMP release count not identified in reviewed disclosures.",
    "processServices": "Process development, analytical testing, comparability, GMP supply, fill-finish and regulatory support.",
    "sources": [
      "https://www.portonadvanced.com/cdmo-solutions/lentivirus",
      "https://www.portonadvanced.com/cdmo-solutions/lentivirus/"
    ]
  },
  "asia-vectorbuilder": {
    "experienceLevel": "Named clinical program",
    "experience": "Company reports multiple GMP LVV batches and release testing for UC101, with US IND clearance in January 2025; exact count not identified in reviewed disclosures.",
    "processServices": "Process development, analytical method development, GMP production, stability testing and QC release.",
    "sources": [
      "https://www.vectorbuilder.cn/about-us/newsroom/news-one-hundred-and-forty-three.html"
    ]
  },
  "asia-xiji": {
    "platform": [
      "Suspension"
    ],
    "experienceLevel": "GMP production",
    "experience": "Provider reports 70+ GMP-grade LVV batches cumulatively; release status and time period unspecified.",
    "sources": [
      "https://cgtcdmo.com/scpt/cat14/cat79/cat80/"
    ]
  },
  "eu-oxb": {
    "experienceLevel": "Commercial supply",
    "experience": "OXB reports 340+ released GMP LVV batches and manufacturing for two commercial programs across its network; no Oxford/Lyon split.",
    "scaleNote": "50 and 200 L LVV platform/transfer evidence; group LVV service advertises 50–1,000 L, without individual site allocation.",
    "processServices": "Process development, analytical testing, technology transfer and GMP manufacturing.",
    "sources": [
      "https://oxb.com/viral-vectors/lentivirus/"
    ]
  },
  "eu-virocell": {
    "experienceLevel": "Named clinical program",
    "experience": "Named UCL collaboration: one GMP LVV batch delivered in 2024 subsequently used for two clinical trials, per August 2026 release.",
    "sources": [
      "https://www.virocell.com/press-releases-blog/virocell-biologics-and-university-college-london-announce-second-clinical-trial-with-a-single-batch-of-lentiviral-vector-produced-by-virocell"
    ]
  },
  "eu-agc": {
    "experience": "Milan reports 400 viral-vector batches across modalities; clinical/commercial LVV release counts not identified in reviewed disclosures.",
    "fillFinish": true,
    "processServices": "Process and analytical development, GMP manufacture, in-house release testing and site fill-finish.",
    "sources": [
      "https://www.agcbio.com/facilities/milan-cell-and-gene-cdmo-services",
      "https://www.agcbio.com/cell-and-gene-therapy-contract-development-manufacturing-cdmo"
    ]
  },
  "eu-vive": {
    "annualCapacity": "Up to 60 LVV reactor batches/year advertised; reported capacity ceiling; actual annual output and available slots not confirmed.",
    "facilityCapacity": "Seven GMP cleanrooms and 3,000 m² dedicated to LVV.",
    "experienceLevel": "GMP production",
    "experience": "Provider reports GMP certification since 2017, clinical trial use and QP release for ex vivo and in vivo LVV; exact released GMP batch count not identified in reviewed disclosures.",
    "fillFinish": true,
    "processServices": "Technology transfer, process development, GMP batches, fill-finish, stability studies and regulatory support.",
    "sources": [
      "https://www.vivebiotech.com/en/frequently-asked-questions-faqs/",
      "https://www.vivebiotech.com/en/services/"
    ]
  }
};
export function capabilityFor(id: string): Capability {
  const base=capabilities[id] ?? {};
  const extra=intelligence[id];
  if(!extra) return base;
  return {...base,...extra,sources:[...new Set([...(base.sources??[]),...(extra.sources??[])])],intelligenceChecked:"2026-12-28"};
}
export const unknown = publicUnknown;
export function capabilityValues(c:Capability) {
  return [c.platform?.join(" / ") || unknown,c.lvvScaleL ? c.lvvScaleL+" L" : unknown,stageLabel(c.stages),c.plasmid?"Offering reported":unknown,c.fillFinish?"Offering reported":unknown,c.update || unknown,c.scaleNote || "",c.stageNote || "",c.integrationNote || "",c.checked || "",c.processServices || unknown,c.facilityCapacity || unknown,c.annualCapacity || unknown,trackRecordLabel(c.experienceLevel),c.experience || unknown,c.intelligenceChecked || "",publicEvidenceBasis];
}
export type CapabilityFilters = {platform:string;scale:string;stage:string;integration:string;update:string;experience?:string;annualCapacity?:string};
export const emptyCapabilityFilters:CapabilityFilters = {platform:"",scale:"",stage:"",integration:"",update:"",experience:"",annualCapacity:""};
export function matchesCapability(c:Capability,f:CapabilityFilters) {
  return (!f.platform || (f.platform==="unknown" ? !c.platform?.length : c.platform?.includes(f.platform as NonNullable<Capability["platform"]>[number]))) &&
    (!f.scale || (f.scale==="unknown" ? !c.lvvScaleL : !!c.lvvScaleL && c.lvvScaleL>=Number(f.scale))) &&
    (!f.stage || (f.stage==="unknown" ? !c.stages?.length : c.stages?.includes(f.stage as NonNullable<Capability["stages"]>[number]))) &&
    (!f.integration || (f.integration==="plasmid" ? c.plasmid : f.integration==="fill" ? c.fillFinish : f.integration==="both" ? c.plasmid && c.fillFinish : !c.plasmid && !c.fillFinish)) &&
    (!f.update || !!c.update) &&
    (!f.experience || (f.experience==="unknown" ? !c.experienceLevel : c.experienceLevel===f.experience)) &&
    (!f.annualCapacity || (f.annualCapacity==="yes" ? !!c.annualCapacity : !c.annualCapacity));
}
export const capabilityHeaders = ["LVV platform","Largest reported LVV scale (L)","Reported GMP service stage","GMP plasmid offering","Fill-finish offering","Capacity / regulatory update","Scale evidence notes","Stage evidence notes","Integration notes","Last checked (field-specific)","Process and analytical services","Reported facility infrastructure","Advertised annual LVV capacity (not availability)","Reported LVV track-record category (may be network-wide)","Public GMP experience with scope","Intelligence reviewed","Evidence basis"];
