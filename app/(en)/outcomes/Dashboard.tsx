"use client";

import { useState } from "react";
import data from "./seer.json";

const sites = data.filter(s => s.id !== "all").sort((a,b) => b.rate - a.rate);
const benchmark = data.find(s => s.id === "all")!;
const seer = (id: string) => "https://seer.cancer.gov/statfacts/html/" + id + ".html";
const trials = [
  {
    name: "CARTITUDE-1", disease: "Multiple myeloma", therapy: "Ciltacabtagene autoleucel",
    cohort: "Heavily pretreated people with relapsed or refractory multiple myeloma.",
    treated: 97, follow: 61.3, result: "32 of 97", pmid: 40459151,
    outcome: "Alive without disease progression for at least five years",
    note: "These 32 people had no maintenance treatment after a single infusion. This count excludes people who were alive but whose disease progressed. Median overall survival for all 97 treated participants was 60.7 months.",
  },
  {
    name: "ZUMA-1", disease: "Large B-cell lymphoma", therapy: "Axicabtagene ciloleucel",
    cohort: "Adults with refractory large B-cell lymphoma in the phase 2 cohort.",
    treated: 101, follow: 63.1, result: "42.6%", pmid: 36821768,
    outcome: "Estimated overall survival at five years",
    note: "Overall survival counts people who are alive whether or not their lymphoma has progressed. The investigators reported a median overall survival of 25.8 months.",
  },
  {
    name: "ELIANA", disease: "B-cell acute lymphoblastic leukemia", therapy: "Tisagenlecleucel",
    cohort: "Children and young adults with relapsed or refractory B-cell acute lymphoblastic leukemia.",
    treated: 79, follow: 79.4, result: "55.0% or 62.4%", pmid: 42525896,
    outcome: "Two estimates of overall survival at five years",
    note: "Both estimates describe the same cohort. When the analysis stopped counting follow-up at new anticancer therapy, survival was 55.0% if stem cell transplant counted as a new treatment and 62.4% if it did not. This difference cannot tell us whether transplant helped.",
  },
];

const control = "max-w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm text-slate-950";
const label = "text-xs font-bold uppercase tracking-wider";
const panel = "rounded-2xl border border-slate-200 p-5 sm:p-7";

export default function Dashboard() {
  const [trialView, showTrials] = useState(false);
  const [study, chooseStudy] = useState(trials[0]);
  const [site, chooseSite] = useState(sites.find(s => s.id === "mulmy")!);
  const [order, sort] = useState("Highest first");
  const sorted = [...sites];
  if (order === "Lowest first") sorted.reverse();
  if (order === "A to Z") sorted.sort((a,b) => a.name.localeCompare(b.name,"en"));

  return <>
    <div role="group" aria-label="Data view" className="my-7 inline-flex rounded-xl bg-slate-100 p-1 text-sm font-bold">
      {["Population survival","CAR-T trials"].map((name,i) =>
        <button key={name} aria-pressed={trialView === !!i} onClick={() => showTrials(!!i)}
          className="cursor-pointer rounded-lg px-4 py-3 text-slate-700 aria-pressed:bg-slate-950 aria-pressed:text-white">{name}</button>
      )}
    </div>
    {trialView ? <section className={panel}>
      <h2 className="text-2xl font-bold">Long-term follow-up after CAR-T</h2>
      <p className="my-3 max-w-3xl text-slate-600">These studies enrolled different groups and used different endpoints. Their results cannot establish which therapy works best.</p>
      <label className="block text-sm font-bold">Select a study
        <select className={control + " mt-2 block w-full sm:w-auto"} value={study.name}
          onChange={e => chooseStudy(trials.find(t => t.name === e.target.value)!)}>
          {trials.map(t => <option key={t.name} value={t.name}>{t.name} · {t.disease}</option>)}
        </select>
      </label>
      <div aria-live="polite" className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl bg-slate-950 p-6 text-white">
          <p className={label + " text-teal-300"}>{study.name}</p>
          <p className="my-4 text-4xl font-bold">{study.result}</p>
          <h3 className="text-xl">{study.outcome}</h3>
          <p className="mt-5 border-t border-slate-700 pt-4 text-sm">{study.treated} treated · {study.follow} months median follow-up</p>
        </div>
        <div className="space-y-4 leading-6">
          <h3 className="text-xl font-bold">{study.therapy}</h3>
          <p>{study.cohort}</p>
          <p>{study.note}</p>
          <a href={"https://pubmed.ncbi.nlm.nih.gov/"+study.pmid+"/"} className="inline-block font-semibold text-teal-800 underline">Read the {study.name} report on PubMed ↗</a>
        </div>
      </div>
    </section> : <section>
      <div className="mb-6 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <div className="rounded-2xl bg-slate-950 p-6 text-white">
          <p className={label + " text-teal-300"}>U.S. SEER · 2016–2022 · All stages</p>
          <h2 className="mt-3 text-2xl font-bold">Five-year relative survival</h2>
          <p className="mt-2 text-sm leading-6 text-slate-200">This compares survival five years after diagnosis with expected survival in a similar general population. It does not measure cure or years left to live.</p>
          <div className="mt-5 flex flex-wrap gap-x-10 gap-y-2">
            <div aria-live="polite"><strong className="block text-4xl text-teal-300">{site.rate.toFixed(1)}%</strong>{site.name}</div>
            <a className="underline underline-offset-4" href={seer("all")}><strong className="block text-4xl">{benchmark.rate}%</strong>All cancers ↗</a>
          </div>
        </div>
        <div className={panel}>
          <label className="block text-sm font-bold">Explore a cancer
            <select className={control + " mt-1 block w-full"} value={site.id} onChange={e => chooseSite(sites.find(s => s.id === e.target.value)!)}>
              {sites.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </label>
          <div aria-live="polite">
            <p className="mt-4 text-sm font-bold">Historical five-year relative survival</p>
            <dl className="my-3 grid grid-cols-3 gap-2">
              {site.history.map((rate,i) => <div key={i} className="rounded-lg bg-teal-50 p-2">
                <dt className="text-xs text-slate-600">{[1975,1995,2015][i]}</dt>
                <dd className="text-lg font-bold text-teal-900">{rate.toFixed(1)}%</dd>
              </div>)}
            </dl>
            <p className="text-xs leading-5 text-slate-600">SEER 8 observations by diagnosis year. The newer pooled estimate covers more registries. Changes in detection and stage mix can affect survival.</p>
            <a className="mt-2 inline-block text-sm font-bold text-teal-800 underline" href={seer(site.id)}>SEER data for {site.name} ↗</a>
          </div>
        </div>
      </div>
      <div className={panel}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-bold">16 selected cancers · 2016–2022</h3>
          <label className="text-sm">Sort by <select className={control} value={order} onChange={e => sort(e.target.value)}>
            {["Highest first","Lowest first","A to Z"].map(o => <option key={o}>{o}</option>)}
          </select></label>
        </div>
        <ul className="divide-y divide-slate-100">
          {sorted.map(s => <li key={s.id} className={"grid grid-cols-[1fr_auto] items-center gap-2 px-2 py-3 text-sm sm:grid-cols-[15rem_1fr_4rem] "+(s===site?"rounded-lg bg-teal-50 font-bold":"")}>
            <a className="underline decoration-slate-300 underline-offset-4 hover:text-teal-800" href={seer(s.id)}>{s.name}</a>
            <div aria-hidden="true" className="col-span-2 row-start-2 h-2 rounded-full bg-slate-100 sm:col-span-1 sm:row-start-auto">
              <div className={"h-full rounded-full "+(s===site?"bg-teal-700":"bg-slate-500")} style={{width:s.rate+"%"}}/>
            </div>
            <strong className="text-right tabular-nums">{s.rate.toFixed(1)}%</strong>
          </li>)}
        </ul>
        <p className="mt-4 text-sm text-slate-600">Each bar runs on a 0–100% scale. Cancer names link to the National Cancer Institute’s SEER fact sheets. The all-cancer reference includes cancers outside this list.</p>
      </div>
    </section>}
  </>;
}
