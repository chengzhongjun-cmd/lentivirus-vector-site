"use client";

import { useState } from "react";
import us from "@/lib/cdmo-directory.json";
import asia from "@/lib/cdmo-directory-asia.json";
import europe from "@/lib/cdmo-directory-europe.json";

type Row = {id:string; name:string; region:string; location:string; status:string; core:boolean; evidence:string; scale:string; sources:string[]; detail:string; reviewed:string; profile?:string};
const base="/directory/lentiviral-vector-cdmo";
const rows: Row[] = [
  ...us.records.map(r => ({id:"us-"+r.id,name:r.organization,region:"United States",location:[r.location,...r.states].join(", "),status:r.category==="Site" ? r.support : r.category,core:r.category==="Site",evidence:r.evidence,scale:"",sources:r.sources,detail:base+"/us",reviewed:us.as_of,profile:"/companies/"+r.slug})),
  ...asia.companies.map(r => ({id:"asia-"+r.id,name:r.name,region:"Asia",location:[r.region,r.manufacturing_location].join(" · "),status:r.status==="listed"?"Documented offering":"Emerging",core:true,evidence:[r.evidence_summary,r.verification_needed].filter(Boolean).join(" "),scale:r.reported_scale ?? "",sources:r.sources,detail:base+"/asia",reviewed:r.last_reviewed})),
  ...asia.watchlist.map(r => ({id:"asia-watch-"+r.id,name:r.name,region:"Asia",location:[r.region,r.location].join(" · "),status:"Watchlist",core:false,evidence:r.reason,scale:"",sources:r.sources,detail:base+"/asia",reviewed:r.last_reviewed})),
  ...europe.records.map(r => ({id:"eu-"+r.id,name:r.name,region:"Europe & UK",location:[r.countries.join(" / "),r.location].filter(Boolean).join(" · "),status:r.status==="listed"?"Documented offering":r.status==="emerging"?"Emerging":r.status==="institutional"?"Institutional":"Watchlist",core:["listed","emerging"].includes(r.status),evidence:[r.evidence,r.verification].filter(Boolean).join(" "),scale:r.scale ?? "",sources:r.sources,detail:base+"/europe",reviewed:r.reviewed})),
].sort((a,b) => a.name.localeCompare(b.name,"en") || a.region.localeCompare(b.region));

function download(visible:Row[]) {
  const count=Math.max(0,...visible.map(r=>r.sources.length));
  const csv=[["Organization","Region","Location","Evidence classification","Reported scale","Evidence","Reviewed",...Array.from({length:count},(_,i)=>"Source "+(i+1))],...visible.map(r=>[r.name,r.region,r.location,r.status,r.scale,r.evidence,r.reviewed,...r.sources,...Array(count-r.sources.length).fill("")])].map(row=>row.map(v=>'"'+String(v??"").replaceAll('"','""')+'"').join(",")).join("\r\n");
  const a=document.createElement("a");
  const url=URL.createObjectURL(new Blob(["\uFEFF",csv],{type:"text/csv;charset=utf-8"}));
  a.href=url;a.download="Global-LVV-CDMO.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);
}

export default function GlobalDirectory() {
  const [query,setQuery]=useState("");
  const [group,setGroup]=useState("core");
  const [region,setRegion]=useState("");
  const matches=rows.filter(r=>(!region||r.region===region)&&[r.name,r.region,r.location,r.status,r.evidence,r.scale].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  const visible=matches.filter(r=>group==="all" || (group==="core"?r.core:!r.core));
  return <section aria-label="Global LVV CDMO results">
    <div className="mb-4 flex flex-wrap gap-2">
      {[["core","Commercial / emerging"],["other","Other & watchlist"],["all","All records"]].map(([key,label])=><button key={key} type="button" aria-pressed={group===key} onClick={()=>setGroup(key)} className="cursor-pointer rounded-full border border-slate-300 px-3 py-2 text-sm font-medium hover:border-teal-700 aria-pressed:border-teal-800 aria-pressed:bg-teal-800 aria-pressed:text-white">{label} · {matches.filter(r=>key==="all" || (key==="core"?r.core:!r.core)).length}</button>)}
    </div>
    <div className="flex flex-wrap items-center gap-3">
      <input type="search" aria-label="Search global LVV CDMO directory" placeholder="Search company, country, city or capability" className="min-w-0 basis-72 grow rounded-lg border border-slate-300 p-3" value={query} onChange={e=>setQuery(e.target.value)} />
      <select aria-label="Region" value={region} onChange={e=>setRegion(e.target.value)} className="rounded-lg border border-slate-300 p-3"><option value="">All regions</option>{["United States","Asia","Europe & UK"].map(r=><option key={r}>{r}</option>)}</select>
      <button type="button" className="cursor-pointer p-2 text-teal-800 underline" onClick={()=>{setQuery("");setGroup("core");setRegion("");}}>Reset</button>
      <button type="button" className="cursor-pointer rounded-lg bg-slate-900 px-4 py-3 text-white disabled:opacity-40" disabled={!visible.length} onClick={()=>download(visible)}>Export CSV</button><a href="/collaborate?type=shortlist" className="rounded-lg border border-teal-700 px-4 py-3 font-semibold text-teal-900 hover:bg-teal-50">Request shortlist</a>
    </div>
    <p className="my-4 text-sm font-semibold" aria-live="polite">{visible.length} of {rows.length} regional records{!visible.length && " · Try All records or reset filters."}</p>
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {visible.map(r=><article key={r.id} className="grid gap-4 py-6 md:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_minmax(0,2fr)]">
        <div className="min-w-0"><h2 className="text-lg font-bold text-teal-900">{r.profile?<a href={r.profile} className="underline underline-offset-4">{r.name}</a>:r.name}</h2>
          <div className="mt-2 flex flex-wrap gap-2"><span className="rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">Public Snapshot</span><a href={"/collaborate?type=directory&company="+encodeURIComponent(r.name)} className="text-xs font-semibold text-teal-800 underline">Claim / update listing</a></div>
          <a href={r.detail} className="mt-2 inline-block text-xs font-semibold text-teal-800 underline">{r.region}</a>
          <p className="mt-1 text-sm text-slate-700">{r.location}</p></div>
        <div className="min-w-0"><span className={"inline-block rounded px-2 py-1 text-xs font-semibold "+(r.core?"bg-teal-50 text-teal-900":"bg-slate-100 text-slate-700")}>{r.status}</span>
          {r.scale && <p className="mt-2 text-sm font-semibold">Reported scale: {r.scale}</p>}
          <p className="mt-2 leading-6 text-slate-700">{r.evidence}</p></div>
        <div className="min-w-0"><p className="text-sm font-semibold">Public evidence</p><ul className="mt-2 space-y-2">{(r.sources??[]).map((s,i)=><li key={s+i}><a href={s} target="_blank" rel="noopener noreferrer" className="break-all text-sm text-teal-800 underline">Source {i+1} · {new URL(s).hostname.replace(/^www\./,"")} ↗</a></li>)}</ul><p className="mt-3 text-xs text-slate-500">Reviewed {r.reviewed}</p></div>
      </article>)}
    </div>
  </section>;
}
