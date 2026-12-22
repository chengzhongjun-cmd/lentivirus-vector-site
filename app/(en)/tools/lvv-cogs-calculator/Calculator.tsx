"use client";
import { useState } from "react";
import { calculateCogs, initialInputs, type CogsInputs } from "@/lib/lvv-cogs";

const formatCost = (value: number | null) => value === null ? "—" : value.toLocaleString("en-US", {style:"currency", currency:"USD", maximumFractionDigits:0});
const formatQty = (value: number) => value.toExponential(2);
const number = (value: number) => value.toLocaleString("en-US", {maximumFractionDigits:2});

const groups: { title: string; fields: { key: keyof CogsInputs; label: string; help: string }[] }[] = [
  { title:"Harvest and downstream recovery", fields:[
    {key:"volume",label:"Harvest volume (L)",help:"Total harvested volume, in liters."},
    {key:"titer",label:"Harvest functional titer (TU/mL)",help:"Measured functional titer; scientific notation is accepted."},
    {key:"recovery",label:"Overall DSP recovery (%)",help:"Measured functional-unit recovery across downstream processing, 0–100."},
    {key:"retention",label:"Additional usable retention (%)",help:"Filling, sampling and inventory losses not already in DSP yield. Default 100% assumes none."},
  ]},
  { title:"Dose and batch release", fields:[
    {key:"dose",label:"Vector requirement per dose (TU)",help:"Default: 2 × 10⁹ TU per modeled ex vivo treatment [1]. Replace with your qualified requirement."},
    {key:"release",label:"Batch release success (%)",help:"Historical probability that an attempted batch is released, 0–100."},
  ]},
  { title:"Manufacturing expenditure (USD)", fields:[
    {key:"cost",label:"Successful batch cost ($)",help:"Default: $835,000 modeled operating cost [1], not fully loaded COGS. Enter your own complete cost for a COGS estimate."},
    {key:"failedCost",label:"Failed batch cost (% of success)",help:"Default 100% assumes failed attempts incur the entire successful-batch cost. Adjust using financial records."},
  ]},
];

export default function Calculator() {
  const [input,setInput] = useState<CogsInputs>({...initialInputs});
  const r = calculateCogs(input);
  return (
    <div className="mt-9 grid items-start gap-6 lg:grid-cols-[1.15fr_1fr]">
      <section className="min-w-0 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7" aria-label="Calculator inputs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Your assumptions</h2>
          <button type="button" onClick={()=>setInput({...initialInputs})} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">Reset to defaults</button>
        </div>
        <p className="text-sm leading-6 text-slate-600">Enter your measured values. Only cost and ex vivo dose are prefilled from the published model. The two 100% defaults are editable assumptions. Fields left blank intentionally have no industry average.</p>
        {groups.map(group=><fieldset key={group.title} className="border-t border-slate-200 pt-4">
          <legend className="pr-2 font-semibold text-slate-950">{group.title}</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            {group.fields.map(field=><label key={field.key} htmlFor={field.key} className="block min-w-0">
              <span className="text-sm font-semibold">{field.label}</span>
              <input id={field.key} name={field.key} value={input[field.key]} onChange={e=>setInput(prev=>({...prev,[field.key]:e.target.value}))} type="text" autoComplete="off" spellCheck={false} aria-describedby={field.key+"-help"} placeholder="Enter value" className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-3 tabular-nums text-slate-950 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"/>
              <span id={field.key+"-help"} className="mt-1.5 block text-xs leading-relaxed text-slate-600">{field.help}</span>
            </label>)}
          </div>
        </fieldset>)}
        <p className="rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-600">The calculator runs in your browser. It does not submit or store the values you enter. Do not include confidential or identifiable information.</p>
      </section>
      <section aria-label="Calculator results" aria-live="polite" className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-slate-950 p-6 text-white">
          <p className="text-sm font-semibold text-teal-200">Risk-adjusted expenditure per complete dose</p>
          <p className="mt-3 break-words text-4xl font-bold tracking-tight tabular-nums">{r.status==="ready"?formatCost(r.perDose):"—"}</p>
          <p className="mt-3 text-sm leading-6 text-slate-300">Includes the cost of failed batch attempts. Interpret as COGS only if the batch cost includes all relevant allocated expenses.</p>
        </div>
        <div className="space-y-6 p-5 sm:p-6">
          {r.status==="incomplete"?<p className="rounded-lg bg-teal-50 p-4 text-sm text-teal-950">Fill all eight fields to see results.</p>:r.status==="invalid"?<p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-950">Enter finite positive volume, titer, dose and cost, with percentages between 0 and 100. Check the magnitude of the values.</p>:<>
          {r.perDose===null&&<p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-950">There are no expected complete released doses for these inputs. Cost per dose is undefined.</p>}
          <dl className="grid grid-cols-2 gap-4">
            {[
              ["Cost per 10⁹ expected usable TU",formatCost(r.perBillion)],
              ["Doses per successful batch",number(r.fullDoses)],
              ["Expected doses per attempted batch",number(r.expectedDoses)],
              ["Expected cost per attempted batch",formatCost(r.expectedCost)],
            ].map(([label,val])=><div key={label} className="min-w-0 rounded-xl border border-slate-200 p-3"><dt className="text-xs leading-5 text-slate-600">{label}</dt><dd className="mt-1 break-words text-xl font-bold tabular-nums">{val}</dd></div>)}
          </dl>
          <div><h3 className="mb-4 font-semibold">Functional-unit accounting</h3>
            <div className="space-y-4">{[
              ["Harvest",r.harvest],["After DSP",r.afterDsp],["Usable if released",r.usable],["Expected released output",r.expectedTU],
            ].map(([label,value])=><div key={String(label)}>
              <div className="mb-1 flex flex-wrap justify-between gap-1 text-sm"><span>{label}</span><span className="font-mono text-xs">{formatQty(Number(value))} TU</span></div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-teal-700" style={{width:(r.harvest>0?Math.max(0,Math.min(100,Number(value)/r.harvest*100)):0)+"%"}}/></div>
            </div>)}</div>
          </div>
          </>}
        </div>
      </section>
    </div>
  );
}
