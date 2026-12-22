"use client";
import {useState} from "react";
import {groups, normalize, root, terms} from "@/lib/glossary";

export default function IndexList(){
  const [query,setQuery]=useState("");
  const [group,setGroup]=useState("");
  const search=normalize(query);
  const results=terms.filter(t=>(!group || t.group===group) &&
    [t.short,t.name,t.zh,t.slug].some(field=>normalize(field).includes(search)));
  function reset(){setGroup("");setQuery("")}
  return <>
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6">
      <label className="block text-sm font-semibold" htmlFor="term">Find a term</label>
      <input id="term" type="search" placeholder="Try VCN, functional titer or 慢病毒载体" value={query} onChange={e=>setQuery(e.target.value)}
        className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base placeholder:text-slate-500" />
      <div role="group" aria-label="Filter by topic" className="mt-4 flex flex-wrap gap-2">
        {["",...groups].map(g=><button key={g} type="button" aria-pressed={group===g} onClick={()=>setGroup(g)}
          className="cursor-pointer rounded-full border border-slate-300 bg-white px-3 py-2 text-sm font-medium hover:border-teal-800 aria-pressed:border-teal-900 aria-pressed:bg-teal-900 aria-pressed:text-white">{g || "All topics"}</button>)}
      </div>
    </div>
    <div className="mt-7 flex justify-between border-b border-slate-300 pb-3 text-sm font-semibold text-slate-600">
      <span role="status">{results.length} of {terms.length} terms</span>
      {query || group ? <button className="cursor-pointer text-teal-800 underline" onClick={reset}>Clear filters</button> : <span>A–Z</span>}
    </div>
    {!results.length && <p className="my-8">No matching terms. Try a shorter name or clear the topic filter.</p>}
    <ul className="grid gap-x-10 md:grid-cols-2">
      {results.map(t=><li key={t.slug} className="border-b border-slate-200 py-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-teal-800">{t.group}</p>
        <h2 className="my-2 text-xl font-bold leading-snug"><a className="hover:text-teal-800 hover:underline" href={root+"/"+t.slug}>{t.name}{t.short && " ("+t.short+")"} <span aria-hidden="true" className="text-teal-700">→</span></a></h2>
        <p lang="zh-CN" className="mb-2 text-sm text-slate-600">{t.zh}</p>
        <p className="leading-7 text-slate-700">{t.definition}</p>
      </li>)}
    </ul>
  </>;
}
