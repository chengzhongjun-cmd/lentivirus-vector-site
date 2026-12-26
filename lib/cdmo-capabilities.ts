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
};
const checked = "2026-12-25";
export const capabilities: Record<string, Capability> = {
  "us-org-1002": {platform:["Suspension"],lvvScaleL:200,scaleNote:"50 and 200 L GMP LVV offering; confirm facility-specific working volume.",fillFinish:true,integrationNote:"In-house GMP fill/finish; synthetic DNA alternative is not GMP pDNA manufacture.",sources:["https://artisbiosolutions.com/lvv-delivery/"],checked},
  "us-org-1007": {platform:["Suspension","Adherent","Fixed-bed","Stable producer"],lvvScaleL:500,scaleNote:"LVV stirred-tank platform advertised up to 500 L; confirm current Fishers GMP allocation.",sources:["https://www.genezen.com/gmp-viral-vector-manufacturing-solutions/lentivirus-manufacturing/"],checked},
  "us-org-1008": {platform:["Suspension","Adherent"],lvvScaleL:250,scaleNote:"Xcite platform reported scalable to 250 L for GMP transfer; not evidence of a released 250 L batch.",stages:["Clinical","Commercial"],stageNote:"Company reports clinical and commercial LVV GMP manufacture; confirm site and schedule.",sources:["https://www.lonza.com/specialized-modalities/cell-and-gene/viral-vectors/lentiviral-vector","https://www.lonza.com/knowledge-center/cellgene/post/large-scale-high-titer-lentiviral-transient-transfection"],checked},
  "us-org-1012": {platform:["Suspension","Adherent","Stable producer"],scaleNote:"Philadelphia center advertises suspension up to 1,000 L across LVV/AAV; LVV-specific maximum not established.",stages:["Clinical","Commercial"],stageNote:"Network advertises early clinical through commercial GMP vector services; specific LVV releases not established.",fillFinish:true,integrationNote:"Integrated fill-finish and plasmid engineering offered; confirm GMP plasmid production location.",sources:["https://minaris.com/viral-vector-gene-therapies/","https://minaris.com/viral-vector-cdmo-services-overview/","https://minaris.com/all-viral-vector-services/viral-vector-gmp-manufacturing/"],checked},
  "us-org-1004": {scaleNote:"2,000 L disclosure applies to AAV; LVV-specific maximum not established.",sources:["https://catalent.com/pharma/cell-gene-therapy/gene-therapy/manufacturing/viral-vector-manufacturing"],checked},
  "us-org-1010": {update:"Nov 2026: announced Carlsbad sale to Lonza; closing targeted mid-2027, subject to conditions. Reconfirm ownership.",},
  "us-org-1013": {update:"2024 Bedford LVV transfer; Feb 2026 agreement identifies Durham for future manufacturing. Verify readiness and release history."},
  "us-org-1014": {plasmid:true,integrationNote:"Hopewell facility announced for GMP plasmid and LVV; confirm operational LVV scope.",sources:["https://www.probiocdmo.com/news/hopewell-plasmid-viral-vector-facility-cell-gene-therapy"],checked,update:"June 2025: Hopewell opening announcement included LVV among intended platforms; utilization not disclosed."},
  "us-org-1015": {update:"May 2026: GI Partners announced completion of acquisition and formation of Rose BioSolutions."},
  "asia-probio": {platform:["Suspension","Adherent"],lvvScaleL:200,scaleNote:"200 L LVV suspension platform; confirm China site-specific allocation.",stages:["Clinical","Commercial"],stageNote:"Clinical supply and commercial service advertised; verify commercial release experience.",plasmid:true,integrationNote:"GMP plasmid manufacturing advertised; confirm whether LVV final fill-finish is included. Plasmid filling is not LVV filling.",sources:["https://www.probiocdmo.com/cell-therapy/lvv/gmp-manufacturing","https://www.probiocdmo.com/resources/resource-library/gmp-plasmid-manufacturing","https://www.probiocdmo.com/cell-therapy/lvv/lentiviral-vector-pc-pv"],checked},
  "asia-obio": {platform:["Suspension","Adherent"],scaleNote:"50–2,000 L across viral-vector infrastructure; LVV maximum not disclosed.",sources:["https://www.obio-tech.com/CDMO1/333"],checked},
  "asia-porton": {platform:["Suspension","Adherent"],lvvScaleL:200,scaleNote:"Reported LVV maximum 200 L per batch; capacity and utilization not audited.",stages:["Clinical"],plasmid:true,fillFinish:true,integrationNote:"GMP plasmid and automated LVV fill-finish advertised; confirm co-location, grade, and program-specific allocation.",sources:["https://www.portonadvanced.com/cdmo-solutions/lentivirus","https://www.portonadvanced.com/cdmo-solutions/plasmid","https://www.portonadvanced.com/cdmo-solutions/gmp-manufacturing/"],checked},
  "asia-ubrigene": {platform:["Suspension"],stages:["Clinical"],stageNote:"Clinical GMP supply advertised; validate production site."},
  "asia-hillgene": {platform:["Suspension"],lvvScaleL:30,scaleNote:"Stated working production scale 2–30 L; reactor rated 5–50 L.",stages:["Clinical"],stageNote:"IND-enabling GMP service; confirm clinical lot release.",update:"Company reports entrusted CAR-T manufacturing license in 2022; verify current LVV scope."},
  "asia-vectorbuilder": {platform:["Suspension","Adherent"],lvvScaleL:200,scaleNote:"200 L LVV suspension disclosed in 2023 prospectus; broader vector scales not used for LVV filter.",stages:["Clinical"],plasmid:true,fillFinish:true,integrationNote:"GMP pDNA and viral-vector fill/finish advertised across provider network; confirm manufacturing location and quality grade.",sources:["https://en.vectorbuilder.com/about-us/about-vectorbuilder.html","https://en.vectorbuilder.com/gmp-manufacturing/virus-manufacturing.html","https://en.vectorbuilder.com/gmp-manufacturing/overview.html"],checked},
  "asia-wx-atu": {scaleNote:"50–500 L viral-vector facility; LVV-specific maximum not established."},
  "asia-xiji": {lvvScaleL:200,scaleNote:"Company-reported 200 L LVV service; confirm actual working volume."},
  "asia-tfbs": {lvvScaleL:50,scaleNote:"50 L early-stage line lists LVV; 500 L late-stage line is not confirmed for LVV.",stages:["Clinical"],update:"Zhubei facility opened in 2024; verify LVV-specific scope."},
  "asia-tcmc": {platform:["Suspension","Adherent"],stages:["Clinical"]},
  "asia-encell": {stages:["Clinical"],fillFinish:true,integrationNote:"DS/DP and filling services reported; verify LVV-specific aseptic configuration."},
  "asia-tbmc": {update:"March 2026 GMP site opening; August 2026 announced LVV development and manufacturing collaboration. Batch release unverified."},
  "eu-oxb": {platform:["Suspension"],lvvScaleL:200,scaleNote:"50 and 200 L LVV platform/transfer evidence; larger 2,000 L group vector capacity cannot establish LVV-specific site scale.",stages:["Clinical","Commercial"],stageNote:"UK commercial LVV; French clinical GMP service; verify site-specific scope.",fillFinish:true,integrationNote:"Integrated fill-finish advertised at group level; verify site.",update:"2025 annual report describes LVV transfer to Lyon at 50 and 200 L.",sources:["https://oxb.com/cdmo/gmp-manufacturing/"],checked},
  "eu-virocell": {platform:["Suspension","Adherent"],lvvScaleL:50,scaleNote:"12–50 L offering.",stages:["Clinical"],stageNote:"Clinical-trial supply publicly reported."},
  "eu-agc": {platform:["Suspension","Adherent"],scaleNote:"Up to 2,000 L group viral-vector suspension; not Milan LVV-specific.",stages:["Clinical","Commercial"],stageNote:"Milan advertises clinical and commercial vector manufacturing including LVV; verify LVV product-specific releases."},
  "eu-vive": {platform:["Fixed-bed","Suspension"],scaleNote:"Fixed-bed 2.4–200 m² (not liters); suspension offering announced.",stages:["Clinical","Commercial"],stageNote:"Clinical and commercial-scale offering; confirm released commercial LVV batches.",update:"Reported addition of suspension processes; confirm available GMP scale."},
  "eu-sk": {lvvScaleL:200,scaleNote:"200 L clinical LVV collaboration; not evidence of released commercial LVV batches.",stages:["Clinical"],update:"2025 named 200 L LVV collaboration; new site's initial qualification batch was AAV, not LVV."},
  "eu-dinamiqs": {scaleNote:"20–1,000 L LVV/AAV facility; completed LVV-specific maximum unconfirmed.",fillFinish:true,integrationNote:"Integrated fill-finish advertised.",update:"Swissmedic viral-vector manufacturing license announced; verify current scope."},
  "eu-sctbio": {update:"ATMP GMP certificate renewal after March 2026 inspection reported; verify current certificate scope."},
  "eu-genevector": {stages:["Clinical"],stageNote:"Local clinical LVV supply documented; current site certificate not independently located."},
  "eu-probiogen": {lvvScaleL:200,scaleNote:"LVV stirred-tank offering up to 200 L; completed GMP batch release not established.",update:"November 2026 manufacturing authorization for viral vectors and vaccines; LVV release unverified."},
  "eu-nhsbt": {stages:["Clinical"]},
  "eu-kcl": {stages:["Clinical"]},
  "eu-creatio": {stages:["Clinical"]},
};
export function capabilityFor(id: string): Capability { return capabilities[id] ?? {}; }
export const unknown = "Not established";
export function capabilityValues(c:Capability) {
  return [c.platform?.join(" / ") || unknown,c.lvvScaleL ? c.lvvScaleL+" L" : unknown,c.stages?.join(" / ") || unknown,c.plasmid?"Offered":unknown,c.fillFinish?"Offered":unknown,c.update || unknown,c.scaleNote || "",c.stageNote || "",c.integrationNote || "",c.checked || ""];
}
export type CapabilityFilters = {platform:string;scale:string;stage:string;integration:string;update:string};
export const emptyCapabilityFilters:CapabilityFilters = {platform:"",scale:"",stage:"",integration:"",update:""};
export function matchesCapability(c:Capability,f:CapabilityFilters) {
  return (!f.platform || (f.platform==="unknown" ? !c.platform?.length : c.platform?.includes(f.platform as NonNullable<Capability["platform"]>[number]))) &&
    (!f.scale || (f.scale==="unknown" ? !c.lvvScaleL : !!c.lvvScaleL && c.lvvScaleL>=Number(f.scale))) &&
    (!f.stage || (f.stage==="unknown" ? !c.stages?.length : c.stages?.includes(f.stage as NonNullable<Capability["stages"]>[number]))) &&
    (!f.integration || (f.integration==="plasmid" ? c.plasmid : f.integration==="fill" ? c.fillFinish : f.integration==="both" ? c.plasmid && c.fillFinish : !c.plasmid && !c.fillFinish)) &&
    (!f.update || !!c.update);
}
export const capabilityHeaders = ["LVV platform","Largest reported LVV scale (L)","GMP service stage","GMP plasmid offering","Fill-finish offering","Capacity / regulatory update","Scale evidence notes","Stage evidence notes","Integration notes","Last checked (field-specific)"];
