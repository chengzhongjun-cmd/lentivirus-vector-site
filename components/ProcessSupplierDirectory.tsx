"use client";

import { csvCell, publicEvidenceBasis, methodologyPath } from "@/lib/supplier-editorial";

import { useMemo, useState } from "react";

export type ProcessSupplier = {
  id: string; category: string; supplier: string; country: string; region: string;
  product: string; scope: string; quality: string; note: string; sources: string[];
};
const regionLabel = (r: string) => r === "US" ? "United States" : r;
const control = "min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-200";

export default function ProcessSupplierDirectory({ records, direction, reviewed }: { records: ProcessSupplier[]; direction: "upstream" | "downstream"; reviewed:string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [region, setRegion] = useState("");
  const [scope, setScope] = useState("");
  const [quality, setQuality] = useState("");
  const unique = (key: "category" | "scope" | "quality") => [...new Set(records.map(r => r[key]))];
  const filtered = useMemo(() => records.filter(r =>
    (!category || r.category === category) && (!region || r.region === region) &&
    (!scope || r.scope === scope) && (!quality || r.quality === quality) &&
    (!query.trim() || query.trim().toLowerCase().split(/\s+/).every(term =>
      [r.supplier, r.country, r.region, r.category, r.product, r.note, r.quality, r.scope].join(" ").toLowerCase().includes(term)))
  ), [records, query, category, region, scope, quality]);
  const reset = () => { setQuery(""); setCategory(""); setRegion(""); setScope(""); setQuality(""); };
  const exportCSV = () => {
    const rows = [["Supplier", "Product or product family", "Category", "Country / brand origin", "Region", "Evidence scope", "Reported quality designation", "Notes", "Public source reviewed", "Evidence basis", "Public sources"],
      ...filtered.map(r => [r.supplier,r.product,r.category,r.country,regionLabel(r.region),r.scope,r.quality,r.note,reviewed,publicEvidenceBasis,r.sources.join(" | ")])];
    const blob = new Blob(["\uFEFF" + rows.map(row => row.map(csvCell).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "lvv-" + direction + "-suppliers.csv";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const select = (label: string, value: string, onChange: (v: string) => void, options: string[], format: (s: string) => string = s => s) =>
    <label className="block text-sm font-medium text-slate-700">{label}
      <select className={control + " mt-1"} value={value} onChange={e => onChange(e.target.value)}><option value="">All</option>{options.map(v => <option key={v} value={v}>{format(v)}</option>)}</select>
    </label>;
  return <section aria-label={direction + " supplier listings"} className="mt-6"><p className="mb-3 text-sm text-slate-600">Product and quality claims are based on reviewed public sources, not independent qualification. <a className="underline" href={methodologyPath}>Editorial methodology</a>.</p>
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6">
      <label className="block text-sm font-medium text-slate-700">Search suppliers, products or keywords
        <input className={control + " mt-1"} type="search" placeholder="Search by company, product, country…" value={query} onChange={e => setQuery(e.target.value)} />
      </label>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {select("Product category", category, setCategory, unique("category"))}
        {select("Region", region, setRegion, ["US","Europe & UK","Asia"], regionLabel)}
        {select("Evidence scope", scope, setScope, unique("scope"))}
        {select("Reported quality designation", quality, setQuality, unique("quality"))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm font-semibold text-slate-700">{filtered.length} of {records.length} product records · {new Set(filtered.map(r => r.supplier)).size} supplier names</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={reset} className="min-h-11 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-100">Reset filters</button>
          <button type="button" disabled={!filtered.length} onClick={exportCSV} className="min-h-11 rounded-lg bg-teal-800 px-4 text-sm font-semibold text-white hover:bg-teal-900 disabled:cursor-not-allowed disabled:opacity-50">Export filtered CSV</button>
        </div>
      </div>
    </div>
    {!filtered.length ? <p role="status" className="mt-6 rounded-xl border border-slate-200 bg-white p-6 text-slate-700">No matching records. Try another search or reset the filters.</p> :
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {filtered.map(r => <article key={r.id} className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold"><span className="rounded bg-slate-100 px-2 py-1 text-slate-700">{r.category}</span><span className={r.scope === "LVV-specific" ? "rounded bg-teal-100 px-2 py-1 text-teal-900" : "rounded bg-slate-100 px-2 py-1 text-slate-700"}>{r.scope}</span></div>
          <h2 className="mt-3 break-words text-lg font-bold text-slate-950">{r.product}</h2>
          <p className="mt-1 font-semibold text-teal-900">{r.supplier}</p>
          <p className="mt-1 text-sm text-slate-600">{r.country} · {regionLabel(r.region)}</p>
          <p className="mt-3 text-sm text-slate-700"><strong>Reported quality designation:</strong> {r.quality}</p>
          <p className="mt-2 flex-1 text-sm leading-6 text-slate-700">{r.note}</p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-slate-100 pt-3">
            {r.sources.map((url, i) => <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-teal-800 underline decoration-teal-400 underline-offset-4 hover:text-teal-950">{i ? "Additional source " + (i + 1) : "Product source"} ↗</a>)}
          </div>
        </article>)}
      </div>}
  </section>;
}
