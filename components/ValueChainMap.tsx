"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { stages, crossCutting, type ChainStage } from "@/lib/value-chain";

const all = [...stages, ...crossCutting];

export default function ValueChainMap() {
  const [selected, setSelected] = useState("materials");
  const panel = useRef<HTMLElement>(null);
  const current = all.find(s => s.id === selected) ?? stages[1];
  const select = (id: string) => {
    setSelected(id);
    if (window.matchMedia("(max-width: 767px)").matches) {
      requestAnimationFrame(() => panel.current?.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}));
    }
  };
  const card = (stage: ChainStage, supporting = false) => {
    const active = selected === stage.id;
    const directory = stage.resources.some(r => r.kind === "Directory");
    return <button type="button" onClick={() => select(stage.id)} key={stage.id} aria-pressed={active} aria-controls="value-chain-details" className={"relative flex h-full w-full min-w-0 flex-col items-start rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:p-5 " + (active ? "border-teal-700 bg-teal-800 text-white shadow-sm" : supporting ? "border-slate-200 bg-slate-50 text-slate-900 hover:border-teal-700 hover:bg-teal-50" : "border-slate-200 bg-white text-slate-900 hover:border-teal-700 hover:bg-teal-50")}>
      <span className={"text-xs font-semibold " + (active?"text-teal-100":"text-slate-500")}>{directory ? "Supplier resources" : "Industry resources"}</span>
      <span className="mt-2 text-base font-bold leading-snug sm:text-lg">{stage.title}</span>
      <span className={"mt-2 grow text-sm leading-5 " + (active?"text-teal-50":"text-slate-600")}>{stage.short}</span>
      <span className={"mt-4 flex items-center gap-1 text-xs font-semibold "+(active?"text-white":"text-teal-800")}>{active?"Selected":"Explore stage"} <span aria-hidden="true">{active?"✓":"→"}</span></span>
    </button>;
  };
  const flowRow = (group: ChainStage[]) => <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">{group.map((s, i) => <div className="relative" key={s.id}>{card(s)}{i < group.length - 1 && <span aria-hidden="true" className="absolute -right-5 top-1/2 hidden -translate-y-1/2 text-lg font-medium text-teal-700 lg:block">→</span>}</div>)}</div>;
  return <div className="mt-8">
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">Development & manufacturing</h2>
        <p className="text-sm text-slate-600">Select any stage to explore its resources.</p>
      </div>
      {flowRow(stages.slice(0,4))}
      <div className="flex items-center justify-center gap-3 py-5 text-sm font-medium text-slate-600"><span className="h-px flex-1 bg-slate-300"/><span aria-hidden="true" className="text-xl text-teal-700">↓</span><span className="h-px flex-1 bg-slate-300"/></div>
      <h2 className="mb-4 text-xl font-bold tracking-tight text-slate-950">Product delivery & commercialization</h2>
      {flowRow(stages.slice(4))}
      <div className="mt-6 border-t border-slate-200 pt-5">
        <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1"><h2 className="text-lg font-bold text-slate-950">Cross-cutting capabilities</h2><p className="text-sm text-slate-600">Support multiple stages of the chain.</p></div>
        <div className="grid gap-3 md:grid-cols-3">{crossCutting.map(s=>card(s,true))}</div>
      </div>
    </div>
    <section ref={panel} id="value-chain-details" aria-labelledby="selected-stage-heading" className="mt-6 scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-5 shadow-sm sm:p-7">
      <div aria-live="polite" aria-atomic="true">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h2 id="selected-stage-heading" className="text-2xl font-bold tracking-tight text-slate-950">{current.title}</h2>
          <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">{current.resources.length} linked resources</span>
        </div>
        <p className="mt-3 max-w-4xl leading-7 text-slate-700">{current.summary}</p>
      </div>
      <div className="mt-5 grid gap-7 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h3 className="text-base font-bold text-slate-900">Products & services</h3>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">{current.offerings.map(item=><li key={item} className="flex gap-2"><span className="text-teal-700" aria-hidden="true">•</span>{item}</li>)}</ul>
          <p className="mt-5 rounded-lg bg-slate-50 p-3 text-sm leading-6 text-slate-700"><strong>Directory coverage:</strong> {current.coverage}</p>
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900">Explore resources</h3>
          <div className="mt-3 grid gap-2">
            {current.resources.map(r=><Link key={r.href} href={r.href} className="group flex min-h-14 items-center gap-3 rounded-lg border border-slate-200 p-3 hover:border-teal-700 hover:bg-teal-50">
              <span className="min-w-0 flex-1"><span className="block text-xs font-semibold text-slate-500">{r.kind}</span><span className="block text-sm font-semibold text-teal-900 group-hover:underline">{r.title}</span></span><span aria-hidden="true" className="text-teal-700">→</span>
            </Link>)}
          </div>
        </div>
      </div>
    </section>
    <p className="mt-4 text-sm leading-6 text-slate-600">This is a conceptual industry supply-chain map, not a manufacturing protocol or strict development sequence. Activities may overlap, and supplier listings are not independent quality qualifications.</p>
  </div>;
}
