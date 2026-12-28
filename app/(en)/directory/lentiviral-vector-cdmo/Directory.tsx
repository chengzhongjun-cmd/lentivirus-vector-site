"use client";

import { csvCell, usCategoryLabels, methodologyPath } from "@/lib/supplier-editorial";

import { useState } from "react";
import data from "@/lib/cdmo-directory.json";
import { capabilityFor, capabilityHeaders, capabilityValues, emptyCapabilityFilters, matchesCapability } from "@/lib/cdmo-capabilities";
import { CapabilityDetails, CapabilityFilterBar } from "@/components/CDMOCapability";

const labels: Record<string, string> = { Site:usCategoryLabels.Site, Institution:usCategoryLabels.Institution, Network:usCategoryLabels.Network, Research:usCategoryLabels.Research, Historical:usCategoryLabels.Historical, All:"All records" };
const descriptions: Record<string, string> = {...data.definitions, All: "Includes institutions, research groups and historical entries outside the commercial count."};
const states = [...new Set(data.records.flatMap(r => r.states))].sort();
const rows = [...data.records].sort((a,b) => a.organization.localeCompare(b.organization, "en"));

// Keep the first cited page per website in each listing. Export all citations.
function websiteLinks(sources: string[]) {
  const links = new Map<string, string>();
  for (const url of sources) {
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (!links.has(host)) links.set(host, url);
  }
  return Array.from(links);
}

function download(records: typeof rows) {
  const maxSources=Math.max(0,...records.map(r=>new Set([...r.sources,...(capabilityFor("us-"+r.id).sources??[])]).size));
  const values = [
    ["Reviewed","Editorial classification","Organization","Location","States","Related names","Support","Evidence",...capabilityHeaders,...Array.from({length:maxSources},(_,i)=>"Source "+(i+1))],
    ...records.map(r => {const c=capabilityFor("us-"+r.id),sources=[...new Set([...r.sources,...(c.sources??[])])];return [data.as_of,labels[r.category],r.organization,r.location,r.states.join(" / "),r.aliases,r.support,r.evidence,...capabilityValues(c),...sources,...Array(maxSources-sources.length).fill("")]}),
  ];
  const csv = values.map(row => row.map(csvCell).join(",")).join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\uFEFF",csv], {type:"text/csv;charset=utf-8"}));
  a.download = "US-LVV-CDMO-" + data.as_of + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}

export default function Directory() {
  const [group,setGroup] = useState("Site");
  const [query,setQuery] = useState("");
  const [state,setState] = useState("");
  const [support,setSupport] = useState("");
  const [chosen,setChosen] = useState<string[]>([]);
  const [expanded,setExpanded] = useState(false);
  const selected = rows.filter(r=>chosen.includes(r.id));
  const toggle = (id:string)=>{setChosen(prev=>prev.includes(id)?prev.filter(x=>x!==id):prev.length<3?[...prev,id]:prev)};
  const shortlist = "/request-cdmo-shortlist"+(selected.length?"?companies="+encodeURIComponent(selected.map(r=>r.organization).join(", ")):"");
  const evidenceTypes = [...new Set(rows.map(r=>r.support))].sort();
  const [capFilters,setCapFilters]=useState(emptyCapabilityFilters);
  const matches = rows.filter(r => matchesCapability(capabilityFor("us-"+r.id),capFilters) &&
    (!state || r.states.includes(state)) && (!support || r.support===support) &&
    [r.organization,r.aliases,r.location,...r.states,r.evidence,r.support,...capabilityValues(capabilityFor("us-"+r.id))].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );
  const visible = matches.filter(r => group === "All" || r.category === group);
  return <section aria-label="Directory results" className={selected.length?"pb-36":""}>
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:sticky lg:top-16 lg:z-20">
    <div className="flex flex-wrap gap-2">
      {Object.entries(labels).map(([key,label]) =>
        <button key={key} type="button" aria-pressed={group===key} onClick={()=>setGroup(key)}
          className="cursor-pointer rounded-full border border-slate-300 px-3 py-2 text-sm font-medium hover:border-teal-700 aria-pressed:border-teal-800 aria-pressed:bg-teal-800 aria-pressed:text-white">
          {label} · {key==="All"?matches.length:matches.filter(r=>r.category===key).length}
        </button>)}
    </div>
    <p className="my-3 text-xs leading-5 text-slate-600">{descriptions[group]}</p>
    <div className="flex flex-wrap items-center gap-3">
      <input type="search" aria-label="Search directory" placeholder="Search names, former brands or cities" className="min-w-0 basis-72 grow rounded-lg border border-slate-300 p-3" value={query} onChange={e=>setQuery(e.target.value)}/>
      <select aria-label="State" className="rounded-lg border border-slate-300 p-3" value={state} onChange={e=>setState(e.target.value)}>
        <option value="">All states</option>{states.map(s=><option key={s}>{s}</option>)}
      </select>
      <select aria-label="Evidence classification" className="max-w-full rounded-lg border border-slate-300 p-3" value={support} onChange={e=>setSupport(e.target.value)}><option value="">All evidence types</option>{evidenceTypes.map(v=><option key={v}>{v}</option>)}</select>
      <button className="cursor-pointer p-2 text-teal-800 underline" onClick={()=>{setQuery("");setState("");setSupport("");setGroup("Site");setCapFilters(emptyCapabilityFilters)}}>Reset</button>
      <button className="cursor-pointer rounded-lg bg-slate-900 px-4 py-3 text-white disabled:opacity-40" disabled={!visible.length} onClick={()=>download(visible)}>Export CSV</button>
      <a href={shortlist} className="rounded-lg border border-teal-700 px-4 py-3 font-semibold text-teal-900 hover:bg-teal-50">Request shortlist</a>
    </div>
    <CapabilityFilterBar filters={capFilters} onChange={setCapFilters}/>
    <p className="mt-3 text-sm font-semibold" aria-live="polite">{visible.length} of {rows.length} records{!visible.length && " · Try All records or reset filters."} · {selected.length}/3 selected for comparison</p>
    </div>
    <p className="mb-4 text-sm text-slate-600">Select up to three organizations for a side-by-side public evidence comparison. Public records are not independently qualified. Unknowns are excluded from positive filters, not treated as absent. The CSV includes supporting source pages. <a href={methodologyPath} className="underline">Editorial methodology</a>.</p>
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {visible.map(r=><article id={"us-"+r.id} key={r.organization} className="grid gap-4 py-6 md:grid-cols-[3fr_5fr_2fr]">
        <div><h2 className="text-lg font-bold"><a className="text-teal-800 underline underline-offset-4" href={"/companies/"+r.slug}>{r.organization}</a></h2>
          <p className="mt-1 text-sm font-medium text-teal-800">{[r.location,...r.states].join(", ")}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2"><span title="Public evidence; no direct vendor confirmation" className="rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">Public-source record</span><a className="text-xs font-semibold text-teal-800 underline" href={"/collaborate?type=directory&company="+encodeURIComponent(r.organization)}>Claim / suggest correction</a></div>
          <label className="mt-3 flex items-center gap-2 text-sm font-medium text-teal-900"><input type="checkbox" checked={chosen.includes(r.id)} disabled={!chosen.includes(r.id)&&chosen.length>=3} onChange={()=>toggle(r.id)}/> Compare</label>
          {r.aliases!==r.organization && <p className="mt-2 text-sm text-slate-500">{r.aliases}</p>}
        </div>
        <div><span className="inline-block rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">{r.category==="Site"?r.support:labels[r.category]}</span>
          <p className="mt-2 leading-6 text-slate-700">{r.evidence}</p><CapabilityDetails capability={capabilityFor("us-"+r.id)} reviewed={data.as_of}/>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          {websiteLinks(r.sources).map(([host,url]) =>
            <a key={host} className="break-words text-teal-800 underline underline-offset-4" href={url} target="_blank" rel="noopener noreferrer">{host} ↗</a>
          )}
        </div>
      </article>)}
    </div>
    {selected.length>0&&<aside aria-label="CDMO comparison tray" className="fixed inset-x-0 bottom-0 z-40 border-t border-teal-200 bg-white shadow-[0_-4px_20px_rgba(15,23,42,0.12)]">
      <div className="mx-auto max-w-7xl px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div><p className="font-semibold text-slate-900">{selected.length} / 3 selected</p><p className="max-w-xl text-xs text-slate-600">{selected.map(r=>r.organization).join(" · ")}</p></div>
          <div className="flex flex-wrap gap-2"><button type="button" onClick={()=>setExpanded(!expanded)} aria-expanded={expanded} aria-controls="cdmo-comparison" className="rounded-lg bg-teal-800 px-3 py-2 text-sm font-semibold text-white">{expanded?"Collapse comparison":"Compare selected"}</button><a href={shortlist} className="rounded-lg border border-teal-700 px-3 py-2 text-sm font-semibold text-teal-900">Request shortlist</a><button type="button" onClick={()=>{setChosen([]);setExpanded(false);}} className="px-2 text-sm text-slate-600 underline">Clear</button></div>
        </div>
        {expanded&&<div id="cdmo-comparison" className="mt-3 max-h-[50vh] overflow-auto border-t border-slate-200 pt-3">
          <p className="mb-3 text-xs text-slate-600">Compare public evidence, not verified GMP capacity or performance. No scores are assigned to real companies.</p>
          <div className="grid gap-3 md:grid-cols-3">{selected.map(r=><div key={r.id} className="rounded-lg border border-slate-200 p-3 text-sm"><div className="flex items-start justify-between gap-2"><h3 className="font-bold text-teal-900">{r.organization}</h3><button type="button" onClick={()=>toggle(r.id)} aria-label={"Remove "+r.organization} className="font-bold text-slate-600">×</button></div><p className="mt-2 text-slate-600">{r.location} · {r.states.join(", ")}</p><p className="mt-2 font-semibold">{r.support}</p><p className="mt-2 leading-6">{r.evidence}</p><a href={"/companies/"+r.slug} className="mt-2 block font-semibold text-teal-800 underline">View company profile</a></div>)}</div>
          <a href="/tools/cdmo-scorecard" className="mt-3 block text-sm font-semibold text-teal-800 underline">Open editable scorecard (up to five CDMOs)</a>
        </div>}
      </div>
    </aside>}
  </section>;
}
