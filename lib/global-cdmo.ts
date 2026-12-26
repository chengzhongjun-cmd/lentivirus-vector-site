import us from "@/lib/cdmo-directory.json";
import asia from "@/lib/cdmo-directory-asia.json";
import europe from "@/lib/cdmo-directory-europe.json";

export type Row = {id:string; name:string; region:string; location:string; status:string; core:boolean; evidence:string; scale:string; sources:string[]; detail:string; reviewed:string; profile?:string};
export const base="/directory/lentiviral-vector-cdmo";
export const rows: Row[] = [
  ...us.records.map(r => ({id:"us-"+r.id,name:r.organization,region:"United States",location:[r.location,...r.states].join(", "),status:r.category==="Site" ? r.support : r.category,core:r.category==="Site",evidence:r.evidence,scale:"",sources:r.sources,detail:base+"/us",reviewed:us.as_of,profile:"/companies/"+r.slug})),
  ...asia.companies.map(r => ({id:"asia-"+r.id,name:r.name,region:"Asia",location:[r.region,r.manufacturing_location].join(" · "),status:r.status==="listed"?"Documented offering":"Emerging",core:true,evidence:[r.evidence_summary,r.verification_needed].filter(Boolean).join(" "),scale:r.reported_scale ?? "",sources:r.sources,detail:base+"/asia",reviewed:r.last_reviewed})),
  ...asia.watchlist.map(r => ({id:"asia-watch-"+r.id,name:r.name,region:"Asia",location:[r.region,r.location].join(" · "),status:"Watchlist",core:false,evidence:r.reason,scale:"",sources:r.sources,detail:base+"/asia",reviewed:r.last_reviewed})),
  ...europe.records.map(r => ({id:"eu-"+r.id,name:r.name,region:"Europe & UK",location:[r.countries.join(" / "),r.location].filter(Boolean).join(" · "),status:r.status==="listed"?"Documented offering":r.status==="emerging"?"Emerging":r.status==="institutional"?"Institutional":"Watchlist",core:["listed","emerging"].includes(r.status),evidence:[r.evidence,r.verification].filter(Boolean).join(" "),scale:r.scale ?? "",sources:r.sources,detail:base+"/europe",reviewed:r.reviewed})),
].sort((a,b) => a.name.localeCompare(b.name,"en") || a.region.localeCompare(b.region));

