"use client";

import { useState } from "react";
import data from "@/lib/cdmo-directory.json";

const labels: Record<string, string> = {
  Site: "Commercial sites", Institution: "Institutions", Network: "Network only",
  Review: "Needs review", Research: "Research", Historical: "Historical", All: "All records",
};
const descriptions: Record<string, string> = {...data.definitions, All: "Includes institutions, uncertain matches and historical entries outside the commercial count."};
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
  const values = [
    ["Reviewed","Group","Organization","Location","States","Related names","Support","Evidence","Source 1","Source 2","Source 3"],
    ...records.map(r => [data.as_of,labels[r.category],r.organization,r.location,r.states.join(" / "),r.aliases,r.support,r.evidence,...r.sources,...Array(3-r.sources.length).fill("")]),
  ];
  const csv = values.map(row => row.map(v => '"' + String(v).replaceAll('"','""') + '"').join(",")).join("\r\n");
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
  const matches = rows.filter(r =>
    (!state || r.states.includes(state)) &&
    [r.organization,r.aliases,r.location,...r.states,r.evidence,r.support].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );
  const visible = matches.filter(r => group === "All" || r.category === group);
  return <section aria-label="Directory results">
    <div className="flex flex-wrap gap-2">
      {Object.entries(labels).map(([key,label]) =>
        <button key={key} type="button" aria-pressed={group===key} onClick={()=>setGroup(key)}
          className="cursor-pointer rounded-full border border-slate-300 px-3 py-2 text-sm font-medium hover:border-teal-700 aria-pressed:border-teal-800 aria-pressed:bg-teal-800 aria-pressed:text-white">
          {label} · {key==="All"?matches.length:matches.filter(r=>r.category===key).length}
        </button>)}
    </div>
    <p className="my-4 text-sm leading-6 text-slate-600">{descriptions[group]}</p>
    <div className="flex flex-wrap items-center gap-3">
      <input type="search" aria-label="Search directory" placeholder="Search names, former brands or cities" className="min-w-0 basis-72 grow rounded-lg border border-slate-300 p-3" value={query} onChange={e=>setQuery(e.target.value)}/>
      <select aria-label="State" className="rounded-lg border border-slate-300 p-3" value={state} onChange={e=>setState(e.target.value)}>
        <option value="">All states</option>{states.map(s=><option key={s}>{s}</option>)}
      </select>
      <button className="cursor-pointer p-2 text-teal-800 underline" onClick={()=>{setQuery("");setState("");setGroup("Site")}}>Reset</button>
      <button className="cursor-pointer rounded-lg bg-slate-900 px-4 py-3 text-white disabled:opacity-40" disabled={!visible.length} onClick={()=>download(visible)}>Export results (CSV)</button>
    </div>
    <p className="my-4 text-sm font-semibold" aria-live="polite">{visible.length} of {rows.length} records{!visible.length && " · Try All records or reset filters."}</p>
    <p className="mb-4 text-sm text-slate-600">Each listing shows one link per website. The CSV includes all source pages.</p>
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {visible.map(r=><article key={r.organization} className="grid gap-4 py-6 md:grid-cols-[3fr_5fr_2fr]">
        <div><h2 className="text-lg font-bold"><a className="text-teal-800 underline underline-offset-4" href={"/companies/"+r.slug}>{r.organization}</a></h2>
          <p className="mt-1 text-sm font-medium text-teal-800">{[r.location,...r.states].join(", ")}</p>
          {r.aliases!==r.organization && <p className="mt-2 text-sm text-slate-500">{r.aliases}</p>}
        </div>
        <div><span className="inline-block rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">{r.category==="Site"?r.support:labels[r.category]}</span>
          <p className="mt-2 leading-6 text-slate-700">{r.evidence}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          {websiteLinks(r.sources).map(([host,url]) =>
            <a key={host} className="break-words text-teal-800 underline underline-offset-4" href={url} target="_blank" rel="noopener noreferrer">{host} ↗</a>
          )}
        </div>
      </article>)}
    </div>
  </section>;
}
