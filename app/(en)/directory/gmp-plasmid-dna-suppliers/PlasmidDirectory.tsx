"use client";

import { csvCell, publicValue, publicEvidenceBasis, regionalStatusLabels, methodologyPath } from "@/lib/supplier-editorial";

import { useState } from "react";
import data from "@/lib/plasmid-supplier-directory.json";

type Row = (typeof data.records)[number];
const rows = [...data.records].sort((a,b) => a.name.localeCompare(b.name,"en") || a.region.localeCompare(b.region));
const regions = [["","All regions"],["US","United States"],["Asia","Asia"],["Europe & UK","Europe & UK"]];
const labels: Record<string,string> = {
  core: "Documented + emerging", documented: "Documented", emerging: "Emerging",
  institutional: "Institutional", watchlist: regionalStatusLabels.watchlist, all: "All records",
};
const descriptions: Record<string,string> = {
  core: "Commercial GMP offerings and emerging providers. Public-source evidence is not an independent qualification.",
  documented: "Explicit GMP plasmid DNA offerings and regional manufacturing footprint; confirm the specific grade and site.",
  emerging: "Announced or newly opened offerings, or incomplete evidence of site or release capability.",
  institutional: "Academic or public external suppliers; confirm access and intended use.",
  watchlist: "Unresolved grade, site, status or adjacent/outsourced services. Not counted as documented or emerging GMP providers.",
  all: "All regional records, including institutional, historical and further-review records.",
};
const inGroup = (r: Row, group: string) => group === "all" || (group === "core" ? ["documented","emerging"].includes(r.status) : r.status === group);
const countries = (r: Row) => r.country.split(";").map(c => c.trim());
const control = "min-w-0 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900";

function download(records: Row[]) {
  const count = Math.max(0,...records.map(r => r.sources.length));
  const values = [
    ["Supplier","Region","Country","Manufacturing location","Editorial classification","Reported quality designation","Reported scale","Catalog LVV plasmids","Evidence","Public source reviewed","Evidence basis",...Array.from({length:count},(_,i) => "Source " + (i+1))],
    ...records.map(r => [r.name,r.region,r.country,r.location,regionalStatusLabels[r.status],publicValue(r.quality_grade),publicValue(r.reported_scale),publicValue(r.catalog_lvv_plasmids),r.evidence_summary,r.last_reviewed,publicEvidenceBasis,...r.sources,...Array(count-r.sources.length).fill("")]),
  ];
  const csv = values.map(row => row.map(csvCell).join(",")).join("\r\n");
  const a = document.createElement("a");
  const url = URL.createObjectURL(new Blob(["\uFEFF",csv],{type:"text/csv;charset=utf-8"}));
  a.href = url;
  a.download = "GMP-plasmid-DNA-suppliers-" + data.as_of + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url),3000);
}

export default function PlasmidDirectory() {
  const [group,setGroup] = useState("core");
  const [region,setRegion] = useState("");
  const [country,setCountry] = useState("");
  const [query,setQuery] = useState("");
  const [catalog,setCatalog] = useState(false);
  const countryOptions = [...new Set(rows.filter(r => !region || r.region === region).flatMap(countries))].sort();
  const matches = rows.filter(r => (!region || r.region === region) && (!country || countries(r).includes(country)) &&
    (!catalog || r.catalog_lvv_plasmids.startsWith("Yes")) &&
    [r.name,r.region,r.country,r.location,r.quality_grade,r.reported_scale,r.catalog_lvv_plasmids,r.evidence_summary].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  const visible = matches.filter(r => inGroup(r,group));
  return <section aria-label="Plasmid DNA supplier results">
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <label className="block text-sm font-semibold text-slate-700 lg:col-span-2">Search suppliers
        <input type="search" className={control + " mt-1"} placeholder="Name, city, grade or capability" value={query} onChange={e => setQuery(e.target.value)} />
      </label>
      <label className="block text-sm font-semibold text-slate-700">Region
        <select className={control + " mt-1"} value={region} onChange={e => { setRegion(e.target.value); setCountry(""); }}>
          {regions.map(([value,label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
      <label className="block text-sm font-semibold text-slate-700">Country
        <select className={control + " mt-1"} value={country} onChange={e => setCountry(e.target.value)}>
          <option value="">All countries</option>{countryOptions.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>
    </div>
    <div className="my-4 flex flex-wrap items-center gap-4">
      <label className="flex cursor-pointer items-center gap-2 text-sm"><input type="checkbox" checked={catalog} onChange={e => setCatalog(e.target.checked)} /> Affirmative catalog LVV plasmid listing (including group-level; verify grade and supply)</label>
      <button type="button" className="cursor-pointer text-sm font-semibold text-teal-800 underline" onClick={() => {setGroup("core");setRegion("");setCountry("");setQuery("");setCatalog(false);}}>Reset filters</button>
    </div>
    <div className="flex flex-wrap gap-2">
      {Object.entries(labels).map(([key,label]) => <button key={key} type="button" aria-pressed={group === key} onClick={() => setGroup(key)}
        className="cursor-pointer rounded-full border border-slate-300 px-3 py-2 text-sm font-medium hover:border-teal-700 aria-pressed:border-teal-800 aria-pressed:bg-teal-800 aria-pressed:text-white">
        {label} · {matches.filter(r => inGroup(r,key)).length}
      </button>)}
    </div>
    <p className="my-4 text-sm leading-6 text-slate-600">{descriptions[group]} <a href={methodologyPath} className="underline">Editorial methodology</a>.</p>
    <div className="my-4 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm font-semibold" aria-live="polite">{visible.length} of {rows.length} regional records{!visible.length && " · Try All records or reset filters."}</p>
      <button type="button" className="cursor-pointer rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white disabled:opacity-40" disabled={!visible.length} onClick={() => download(visible)}>Export results (CSV)</button>
    </div>
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {visible.map(r => <article key={r.region + ":" + r.name} className="grid gap-4 py-6 md:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_minmax(0,2fr)]">
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-teal-900">{r.name}</h2>
          <p className="mt-2 text-sm font-medium text-teal-800">{r.country} · {r.location}</p>
          <span className={"mt-3 inline-block rounded px-2 py-1 text-xs font-semibold " + (r.status === "documented" ? "bg-teal-50 text-teal-900" : r.status === "institutional" ? "bg-blue-50 text-blue-900" : "bg-amber-50 text-amber-900")}>{regionalStatusLabels[r.status]}</span>
        </div>
        <div className="min-w-0 space-y-2 text-sm leading-6 text-slate-700">
          <p><strong>Reported quality designation:</strong> {publicValue(r.quality_grade)}</p>
          <p><strong>Reported scale:</strong> {publicValue(r.reported_scale)}</p>
          <p><strong>Catalog LVV plasmids:</strong> {publicValue(r.catalog_lvv_plasmids)}</p>
          <p>{r.evidence_summary}</p>
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-700">Public evidence</p>
          <ul className="mt-2 space-y-2">
            {r.sources.map((source,i) => <li key={source + i}><a href={source} target="_blank" rel="noopener noreferrer" className="break-all text-sm font-medium text-teal-800 underline underline-offset-4">Source {i+1} · {new URL(source).hostname.replace(/^www\./,"")} ↗</a></li>)}
          </ul>
          <p className="mt-3 text-xs text-slate-500">Reviewed {r.last_reviewed}</p>
        </div>
      </article>)}
    </div>
  </section>;
}
