import "server-only";
import { csvCell, publicValue, publicEvidenceBasis, usCategoryLabels, regionalStatusLabels } from "@/lib/supplier-editorial";
import { capabilityFor, capabilityHeaders, capabilityValues } from "@/lib/cdmo-capabilities";
import { rows as globalRows } from "@/lib/global-cdmo";
import us from "@/lib/cdmo-directory.json";
import asia from "@/lib/cdmo-directory-asia.json";
import europe from "@/lib/cdmo-directory-europe.json";
import plasmid from "@/lib/plasmid-supplier-directory.json";
import processSuppliers from "@/lib/lvv-process-suppliers.json";
import clinical from "@/lib/clinical-studies.json";

function usCsv() {
const data=us; const records=data.records; const labels: Record<string,string> = usCategoryLabels;
  const maxSources=Math.max(0,...records.map(r=>new Set([...r.sources,...(capabilityFor("us-"+r.id).sources??[])]).size));
  const values = [
    ["Reviewed","Editorial classification","Organization","Location","States","Related names","Support","Evidence",...capabilityHeaders,...Array.from({length:maxSources},(_,i)=>"Source "+(i+1))],
    ...records.map(r => {const c=capabilityFor("us-"+r.id),sources=[...new Set([...r.sources,...(c.sources??[])])];return [data.as_of,labels[r.category],r.organization,r.location,r.states.join(" / "),r.aliases,r.support,r.evidence,...capabilityValues(c),...sources,...Array(maxSources-sources.length).fill("")]}),
  ];
  const csv = values.map(row => row.map(csvCell).join(",")).join("\r\n");
  return csv;
}

function globalCsv() {
const visible=globalRows;
  const count=Math.max(0,...visible.map(r=>new Set([...r.sources,...(capabilityFor(r.id).sources??[])]).size));
  const csv=[["Organization","Region","Location","Editorial classification","Provider-reported scale","Evidence","Reviewed",...capabilityHeaders,...Array.from({length:count},(_,i)=>"Source "+(i+1))],...visible.map(r=>{const c=capabilityFor(r.id), sources=[...new Set([...r.sources,...(c.sources??[])])];return [r.name,r.region,r.location,r.status,publicValue(r.scale),r.evidence,r.reviewed,...capabilityValues(c),...sources,...Array(count-sources.length).fill("")]})].map(row=>row.map(csvCell).join(",")).join("\r\n");
  return csv;
}

function asiaCsv() {
const data=asia;
type Row = {
  id: string; name: string; localName: string | null; region: string;
  location: string | null; status: string; confidence: string | null;
  scale: string | null; evidence: string; verification: string | null;
  website: string | null; sources: string[]; reviewed: string;
};

const rows: Row[] = [
  ...data.companies.map(c => ({
    id: c.id, name: c.name, localName: c.local_name, region: c.region,
    location: c.manufacturing_location, status: c.status, confidence: c.evidence_confidence,
    scale: c.reported_scale, evidence: c.evidence_summary, verification: c.verification_needed,
    website: c.website, sources: c.sources, reviewed: c.last_reviewed,
  })),
  ...data.watchlist.map(c => ({
    id: c.id, name: c.name, localName: c.local_name, region: c.region,
    location: c.location, status: "watchlist", confidence: null,
    scale: null, evidence: c.reason, verification: null, website: c.website,
    sources: c.sources, reviewed: c.last_reviewed,
  })),
].sort((a, b) => a.name.localeCompare(b.name, "en"));

const regionLabel = (region: string) => region === "China mainland" ? "Mainland China" : region;
const capability = (r:Row) => capabilityFor((r.status==="watchlist"?"asia-watch-":"asia-")+r.id);
const allSources = (r:Row) => [...new Set([...r.sources,...(capability(r).sources??[])])];

const records=rows;
  const sourceCount = Math.max(0, ...records.map(r => allSources(r).length));
  const values = [
    ["Reviewed", "Editorial classification", "Organization", "Local name", "Region", "Manufacturing location", "Reported scale", "Evidence confidence", "Evidence", "Verification needed", "Website", ...capabilityHeaders, ...Array.from({length: sourceCount}, (_, i) => "Source " + (i + 1))],
    ...records.map(r => [r.reviewed, regionalStatusLabels[r.status], r.name, r.localName, regionLabel(r.region), r.location, publicValue(r.scale), r.confidence, r.evidence, r.verification, r.website, ...capabilityValues(capability(r)), ...allSources(r), ...Array(sourceCount - allSources(r).length).fill("")]),
  ];
  const csv = values.map(row => row.map(csvCell).join(",")).join("\r\n");
  return csv;
}

function europeCsv() {
const data=europe; type Row=(typeof data.records)[number]; const records=data.records;
const capability = (r:Row) => capabilityFor("eu-"+r.id);
const allSources = (r:Row) => [...new Set([...r.sources,...(capability(r).sources??[])])];


  const sourceCount = Math.max(0, ...records.map(r => allSources(r).length));
  const values = [
    ["Reviewed", "Editorial classification", "Organization", "Country / countries", "Manufacturing location", "Reported scale", "Evidence confidence", "Evidence", "Verification needed", "Website", ...capabilityHeaders, ...Array.from({length: sourceCount}, (_, i) => "Source " + (i + 1))],
    ...records.map(r => [r.reviewed, regionalStatusLabels[r.status], r.name, r.countries.join("; "), r.location, publicValue(r.scale), r.confidence, r.evidence, r.verification, r.website, ...capabilityValues(capability(r)), ...allSources(r), ...Array(sourceCount - allSources(r).length).fill("")]),
  ];
  const csv = values.map(row => row.map(csvCell).join(",")).join("\r\n");
  return csv;
}

function plasmidCsv() {
const data=plasmid; const records=data.records;
  const count = Math.max(0,...records.map(r => r.sources.length));
  const values = [
    ["Supplier","Region","Country","Manufacturing location","Editorial classification","Reported quality designation","Reported scale","Catalog LVV plasmids","Evidence","Public source reviewed","Evidence basis",...Array.from({length:count},(_,i) => "Source " + (i+1))],
    ...records.map(r => [r.name,r.region,r.country,r.location,regionalStatusLabels[r.status],publicValue(r.quality_grade),publicValue(r.reported_scale),publicValue(r.catalog_lvv_plasmids),r.evidence_summary,r.last_reviewed,publicEvidenceBasis,...r.sources,...Array(count-r.sources.length).fill("")]),
  ];
  const csv = values.map(row => row.map(csvCell).join(",")).join("\r\n");
  return csv;
}

function processCsv(direction: "upstream" | "downstream") {
  const records = processSuppliers[direction];
  const rows = [["Supplier", "Product or product family", "Category", "Country / brand origin", "Region", "Evidence scope", "Reported quality designation", "Notes", "Public source reviewed", "Evidence basis", "Public sources"],
    ...records.map(r => [r.supplier,r.product,r.category,r.country,r.region === "US" ? "United States" : r.region,r.scope,r.quality,r.note,processSuppliers.as_of,publicEvidenceBasis,r.sources.join(" | ")])];
  return rows.map(row => row.map(csvCell).join(",")).join("\r\n");
}
function clinicalCsv() {
  const fields = Object.keys(clinical[0]) as (keyof (typeof clinical)[number])[];
  return [fields.map(csvCell).join(","), ...clinical.map(row => fields.map(k => csvCell(row[k])).join(","))].join("\r\n");
}
export function memberCsv(dataset: string) {
  switch (dataset) {
    case "global": return { csv: globalCsv(), filename: "Global-LVV-CDMO.csv" };
    case "us": return { csv: usCsv(), filename: "US-LVV-CDMO-" + us.as_of + ".csv" };
    case "asia": return { csv: asiaCsv(), filename: "Asia-LVV-CDMO-" + asia.as_of + ".csv" };
    case "europe": return { csv: europeCsv(), filename: "Europe-UK-LVV-CDMO-" + europe.as_of + ".csv" };
    case "plasmid": return { csv: plasmidCsv(), filename: "GMP-plasmid-DNA-suppliers-" + plasmid.as_of + ".csv" };
    case "upstream": case "downstream": return { csv: processCsv(dataset), filename: "lvv-" + dataset + "-suppliers.csv" };
    case "clinical": return { csv: clinicalCsv(), filename: "in-vivo-car-t-reports.csv" };
    default: return null;
  }
}
