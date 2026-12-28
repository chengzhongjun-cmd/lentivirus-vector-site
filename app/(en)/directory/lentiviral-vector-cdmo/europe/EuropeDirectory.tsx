"use client";

import { csvCell, publicValue, regionalStatusLabels, methodologyPath } from "@/lib/supplier-editorial";

import { useState } from "react";
import { capabilityFor, capabilityHeaders, capabilityValues, emptyCapabilityFilters, matchesCapability } from "@/lib/cdmo-capabilities";
import { CapabilityDetails, CapabilityFilterBar } from "@/components/CDMOCapability";
import data from "@/lib/cdmo-directory-europe.json";

type Row = (typeof data.records)[number];

const rows = [...data.records].sort((a, b) => a.name.localeCompare(b.name, "en"));
const labels: Record<string, string> = {
  core: "Listed + emerging", listed: "Publicly documented offerings", emerging: regionalStatusLabels.emerging,
  institutional: "Institutional / nonprofit", watchlist: regionalStatusLabels.watchlist, all: "All records",
};
const descriptions: Record<string, string> = {
  core: "Commercial providers with documented local GMP LVV offerings, plus emerging facilities. Listed does not mean independently audited or commercially released.",
  listed: "Public evidence of local third-party GMP LVV services and manufacturing infrastructure; verify product-specific scope directly.",
  emerging: "Recently authorized or announced GMP LVV offerings without established public evidence of completed LVV batch release.",
  institutional: "Public or nonprofit facilities; confirm access, manufacturing scope, and contract eligibility directly. Not counted as commercial providers.",
  watchlist: "Historical, adjacent, overseas, or records requiring more local LVV evidence. Outside the current core directory count.",
  all: "All reviewed organizations, including institutional and excluded candidates.",
};
const inGroup = (row: Row, group: string) => group === "all" || (group === "core" ? ["listed", "emerging"].includes(row.status) : row.status === group);
const statusLabel = regionalStatusLabels;

const capability = (r:Row) => capabilityFor("eu-"+r.id);
const allSources = (r:Row) => [...new Set([...r.sources,...(capability(r).sources??[])])];

function download(records: Row[]) {
  const sourceCount = Math.max(0, ...records.map(r => allSources(r).length));
  const values = [
    ["Reviewed", "Editorial classification", "Organization", "Country / countries", "Manufacturing location", "Reported scale", "Evidence confidence", "Evidence", "Verification needed", "Website", ...capabilityHeaders, ...Array.from({length: sourceCount}, (_, i) => "Source " + (i + 1))],
    ...records.map(r => [r.reviewed, regionalStatusLabels[r.status], r.name, r.countries.join("; "), r.location, publicValue(r.scale), r.confidence, r.evidence, r.verification, r.website, ...capabilityValues(capability(r)), ...allSources(r), ...Array(sourceCount - allSources(r).length).fill("")]),
  ];
  const csv = values.map(row => row.map(csvCell).join(",")).join("\r\n");
  const a = document.createElement("a");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], {type: "text/csv;charset=utf-8"}));
  a.href = url;
  a.download = "Europe-UK-LVV-CDMO-" + data.as_of + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}

export default function EuropeDirectory() {
  const [group, setGroup] = useState("core");
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");
  const [capFilters,setCapFilters]=useState(emptyCapabilityFilters);
  const matches = rows.filter(r => matchesCapability(capability(r),capFilters) && (!region || r.countries.includes(region)) &&
    [r.name, r.location, ...r.countries, r.scale, r.evidence, r.verification,...capabilityValues(capability(r))].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  const visible = matches.filter(r => inGroup(r, group));
  return <section aria-label="Europe and UK directory results">
    <div className="flex flex-wrap gap-2">
      {Object.entries(labels).map(([key, label]) => <button key={key} type="button" aria-pressed={group === key} onClick={() => setGroup(key)}
        className="cursor-pointer rounded-full border border-slate-300 px-3 py-2 text-sm font-medium hover:border-teal-700 aria-pressed:border-teal-800 aria-pressed:bg-teal-800 aria-pressed:text-white">
        {label} · {matches.filter(r => inGroup(r, key)).length}
      </button>)}
    </div>
    <p className="my-4 text-sm leading-6 text-slate-600">{descriptions[group]} <a href={methodologyPath} className="underline">Editorial methodology</a>.</p>
    <div className="flex flex-wrap items-center gap-3">
      <input type="search" aria-label="Search Europe and UK directory" placeholder="Search names, cities or capabilities" className="min-w-0 basis-72 grow rounded-lg border border-slate-300 p-3" value={query} onChange={e => setQuery(e.target.value)} />
      <select aria-label="Country" className="max-w-full rounded-lg border border-slate-300 p-3" value={region} onChange={e => setRegion(e.target.value)}>
        <option value="">All countries</option>{data.scope.map(r => <option key={r} value={r}>{r}</option>)}
      </select>
      <button type="button" className="cursor-pointer p-2 text-teal-800 underline" onClick={() => {setGroup("core"); setQuery(""); setRegion("");setCapFilters(emptyCapabilityFilters);}}>Reset</button>
      <button type="button" className="cursor-pointer rounded-lg bg-slate-900 px-4 py-3 text-white disabled:opacity-40" disabled={!visible.length} onClick={() => download(visible)}>Export CSV</button><a href="/request-cdmo-shortlist" className="rounded-lg border border-teal-700 px-4 py-3 font-semibold text-teal-900 hover:bg-teal-50">Request shortlist</a>
    </div>
    <CapabilityFilterBar filters={capFilters} onChange={setCapFilters}/>
    <p className="my-4 text-sm font-semibold" aria-live="polite">{visible.length} of {rows.length} reviewed records{!visible.length && " · Try All records or reset filters."}</p>
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {visible.map(r => <article key={r.id} className="grid gap-4 py-6 md:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_minmax(0,2fr)]">
        <div className="min-w-0">
          <h2 className="text-lg font-bold">{r.website ? <a href={r.website} target="_blank" rel="noopener noreferrer" className="text-teal-800 underline underline-offset-4">{r.name} ↗</a> : r.name}</h2>
          <div className="mt-2 flex flex-wrap gap-2"><span title="Public evidence; no direct vendor confirmation" className="rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">Public-source record</span><a href={"/collaborate?type=directory&company="+encodeURIComponent(r.name)} className="text-xs font-semibold text-teal-800 underline">Claim / suggest correction</a></div>
          <p className="mt-2 text-sm font-medium text-teal-800">{r.countries.join(" / ")}{r.location ? " · " + r.location : ""}</p>
        </div>
        <div className="min-w-0">
          <span className={"inline-block rounded px-2 py-1 text-xs font-semibold " + (r.status === "listed" ? "bg-teal-50 text-teal-900" : r.status === "institutional" ? "bg-blue-50 text-blue-900" : "bg-amber-50 text-amber-900")}>{statusLabel[r.status]}</span>
          {r.status !== "watchlist" && <p className="mt-2 text-sm font-semibold text-slate-800">Reported scale: {publicValue(r.scale)}</p>}
          <p className="mt-2 leading-6 text-slate-700">{r.evidence}</p>
          {r.verification && <p className="mt-2 text-sm leading-6 text-slate-600"><strong>Verify:</strong> {r.verification}</p>}
          <CapabilityDetails capability={capability(r)} reviewed={r.reviewed}/>
          {r.confidence && <p className="mt-2 text-xs text-slate-500">Public evidence confidence: {r.confidence}</p>}
        </div>
        <div className="min-w-0 flex flex-col gap-2 text-sm">
          <p className="font-semibold text-slate-700">Sources</p>
          {r.sources.map((url, i) => <a key={url} className="break-words text-teal-800 underline underline-offset-4" href={url} target="_blank" rel="noopener noreferrer">{i+1}. {new URL(url).hostname.replace(/^www\./, "")} ↗</a>)}
        </div>
      </article>)}
    </div>
  </section>;
}
