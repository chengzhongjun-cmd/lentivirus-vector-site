"use client";

import { useState } from "react";
import { assessmentCsv, blankAssessment, criteria, defaultAssessment, renameCandidate, scoreAssessment, setCandidateRating } from "@/lib/cdmo-scorecard";

const levels = ["Does not meet project criterion (evidence required)", "Documented project-fit gaps", "Acceptable with documented limitations", "Meets project criterion", "Exceeds project criterion"];
const field = "rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-950 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100";
const secondary = "rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50";

export default function Scorecard({ blank = false }: { blank?: boolean }) {
  const [a, setA] = useState(blank ? blankAssessment : defaultAssessment);
  const { totalWeight, results, ranking } = scoreAssessment(a);
  const visible = a.names.slice(0, a.count);
  const name = (i: number) => a.names[i].trim() || "CDMO " + String.fromCharCode(65 + i);
  const first = ranking[0];
  const leaders = first ? ranking.filter(r => r.points === first.points) : [];

  function download() {
    const url = URL.createObjectURL(new Blob(["\uFEFF", assessmentCsv(a)], { type: "text/csv;charset=utf-8;" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "lvv-cdmo-scorecard.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <div className="mt-8 space-y-6">
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" aria-label="Assessment setup and score ranking">
      <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_1.35fr]">
        <div className="space-y-5">
          <h2 className="text-xl font-bold">Comparison setup</h2>
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Number of CDMOs</legend>
            <div className="flex flex-wrap gap-2">
              {[2,3,4,5].map(count => <button key={count} type="button" aria-pressed={a.count === count} onClick={() => setA(p => ({...p, count}))}
                className={"min-w-14 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors " + (a.count === count ? "border-teal-800 bg-teal-800 text-white" : "border-slate-300 bg-white hover:bg-slate-50")}>{count}</button>)}
            </div>
          </fieldset>
          <div className="grid gap-3 sm:grid-cols-2">
            {visible.map((value, i) => <label key={i} className="min-w-0 text-sm font-semibold text-slate-700">Company {i+1}
              <input className={field + " mt-1 block w-full"} value={value} maxLength={100} onChange={e => setA(p => renameCandidate(p,i,e.target.value))} />
              <span className="mt-1 block text-xs font-normal text-slate-500">{a.illustrative[i]?"Fictional example ratings":"Project assessment; not independently verified"}</span>
            </label>)}
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setA(blank ? blankAssessment() : defaultAssessment())} className={secondary}>Reset</button>
            <button type="button" onClick={download} className="rounded-lg bg-teal-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-900">Download CSV</button>
            <button type="button" onClick={() => setA(p => ({ ...p, scores: p.scores.map(row => row.map(() => 0)), illustrative:p.illustrative.map(()=>false) }))} className={secondary}>Clear ratings</button>
          </div>
          <p className="text-xs leading-5 text-slate-500">Editing an example rating starts an empty user assessment with your new rating. Renaming a company clears only its ratings and any remaining fictional examples. Your entries stay in this browser session. Export to save a record; no data is submitted or stored by this scorecard.</p>
        </div>
        <div aria-live="polite" className="min-w-0 overflow-hidden rounded-xl border border-slate-200">
          <div className="bg-slate-950 p-5 text-white sm:p-6">
            <p className="text-sm font-semibold text-teal-200">{leaders.length > 1 ? "Joint highest entered score" : "Highest entered score"}</p>
            <p className="mt-2 break-words text-xl font-bold">{leaders.length ? leaders.map(r => name(r.i)).join(" · ") : totalWeight === 0 ? "Set at least one positive weight" : "Awaiting complete user ratings"}</p>
            <p className="mt-2 text-4xl font-bold tabular-nums">{first?.score == null ? "—" : first.score.toFixed(1)} <span className="text-lg font-medium text-slate-300">/ 100</span></p>
            <p className="mt-2 text-xs text-slate-300">Fictional or user-entered ratings only; not an editorial ranking, quality finding or qualification decision.</p>
          </div>
          <div className="space-y-4 p-5 sm:p-6">
            {ranking.map((r, idx) => {
              const rank = ranking.findIndex(item => item.points === r.points) + 1;
              return <div key={r.i}>
                <div className="mb-1.5 flex items-baseline justify-between gap-4 text-sm">
                  <span className="min-w-0 break-words font-semibold">{rank}. {name(r.i)}</span>
                  <span className="shrink-0 font-bold tabular-nums">{r.score?.toFixed(1)}</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100"><div className={"h-full rounded-full " + (idx < leaders.length ? "bg-teal-700" : "bg-slate-500")} style={{width: (r.score ?? 0) + "%"}} /></div>
              </div>;
            })}
            {!ranking.length && <p className="text-sm text-slate-600">{totalWeight === 0 ? "All criteria have zero weight." : "Rate each positive-weight criterion for a candidate before ranking."}</p>}
          </div>
        </div>
      </div>
    </section>
    <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-7" aria-labelledby="comparison-title">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><h2 id="comparison-title" className="text-xl font-bold">Editable comparison matrix</h2>
          <p className="mt-1 text-sm text-slate-600">Rate project fit from 1–5 based on evidence, or leave a criterion pending. Unknown does not mean poor performance. Assign weights from 0–100; complete candidates are ranked.</p>
        </div>
        <span className={"rounded-lg px-3 py-2 text-sm font-semibold " + (totalWeight === 100 ? "bg-teal-50 text-teal-900" : "bg-amber-50 text-amber-900")}>Total weight: {totalWeight}%</span>
      </div>
      {totalWeight !== 100 && <p role="status" className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">{totalWeight === 0 ? "Add a positive weight to calculate scores." : "Weights are normalized by their total. A sum of 100% is recommended."}</p>}
      <p className="mt-4 text-xs text-slate-500">On smaller screens, scroll horizontally to compare all companies.</p>
      <div tabIndex={0} aria-label="Scrollable CDMO comparison matrix" className="mt-2 overflow-x-auto rounded-xl border border-slate-200 focus:outline-teal-700">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-slate-100"><tr>
            <th scope="col" className="sticky left-0 z-10 min-w-52 bg-slate-100 p-3 sm:min-w-64">Evaluation criterion</th>
            <th scope="col" className="min-w-24 p-3 text-center">Weight</th>
            {visible.map((_, i) => <th key={i} scope="col" className="min-w-28 max-w-40 break-words p-3 text-center">{name(i)}</th>)}
          </tr></thead>
          <tbody>{criteria.map((criterion, j) => <tr key={criterion.name} className="border-t border-slate-200">
            <th scope="row" className="sticky left-0 z-10 bg-white p-3 text-sm font-semibold"><div>{criterion.name}</div><span className="mt-1 block text-xs font-normal leading-5 text-slate-500">{criterion.evidence}</span></th>
            <td className="p-2 text-center"><input type="number" min={0} max={100} step={1} inputMode="numeric" aria-label={criterion.name + " weight"} className={field + " w-20 text-center tabular-nums"} value={a.weights[j]} onChange={e => {
              const weight = Math.max(0, Math.min(100, Math.round(Number(e.target.value) || 0)));
              setA(p => ({...p, weights: p.weights.map((w,k) => k === j ? weight : w)}));
            }}/></td>
            {visible.map((_,i) => <td key={i} className="p-2 text-center"><select aria-label={name(i) + " — " + criterion.name} className={field + " w-full max-w-28 text-center font-semibold tabular-nums " + (a.scores[i][j] >= 4 ? "border-teal-300 bg-teal-50" : a.scores[i][j] > 0 && a.scores[i][j] <= 2 ? "border-amber-300 bg-amber-50" : "")} value={a.scores[i][j]} onChange={e => {
              const score = Number(e.target.value);
              setA(p => setCandidateRating(p,i,j,score));
            }}><option value={0}>Pending evidence</option>{levels.map((label,k) => <option key={label} value={k+1} title={label}>{k+1}</option>)}</select></td>)}
          </tr>)}</tbody>
          <tfoot><tr className="border-t-2 border-slate-300 bg-slate-100 font-bold">
            <th scope="row" className="sticky left-0 bg-slate-100 p-3">User assessment score / 100</th>
            <td className="p-3 text-center">{totalWeight}%</td>
            {results.map(r => <td key={r.i} className="p-3 text-center tabular-nums">{r.score === null ? "—" : r.score.toFixed(1)}</td>)}
          </tr></tfoot>
        </table>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600">{levels.map((label,i) => <span key={label}><strong className="text-slate-900">{i+1}</strong> {label}</span>)}</div>
    </section>
  </div>;
}
