import { stageLabel, trackRecordLabel, methodologyPath } from "@/lib/supplier-editorial";
import type { Capability, CapabilityFilters } from "@/lib/cdmo-capabilities";
import { unknown } from "@/lib/cdmo-capabilities";

const filterOptions: { key:keyof CapabilityFilters; label:string; options:[string,string][] }[] = [
 {key:"platform",label:"LVV platform",options:[["","All platforms"],["Suspension","Suspension"],["Adherent","Adherent"],["Fixed-bed","Fixed-bed"],["Stable producer","Stable producer"],["unknown",unknown]]},
 {key:"scale",label:"Reported LVV scale",options:[["","Any scale"],["50","≥ 50 L"],["200","≥ 200 L"],["500","≥ 500 L"],["1000","≥ 1,000 L"],["2000","≥ 2,000 L"],["unknown",unknown]]},
 {key:"stage",label:"Reported GMP service stage",options:[["","All stages"],["Clinical","Clinical service reported"],["Commercial","Commercial service reported"],["unknown",unknown]]},
 {key:"integration",label:"Integrated services",options:[["","All offerings"],["plasmid","GMP plasmid"],["fill","Fill-finish"],["both","Both publicly offered"],["unknown","Neither established in reviewed sources"]]},
 {key:"experience",label:"Reported LVV track record",options:[["","All records"],["GMP production","Reported GMP production experience"],["Named clinical program","Reported named clinical program"],["Commercial supply","Reported commercial supply experience"],["unknown",unknown]]},
 {key:"annualCapacity",label:"Annual LVV capacity",options:[["","All records"],["yes","Publicly disclosed"],["unknown",unknown]]},
 {key:"update",label:"Public updates",options:[["","All records"],["yes","Expansion / regulatory updates"]]},
];
export function CapabilityFilterBar({filters,onChange}:{filters:CapabilityFilters;onChange:(f:CapabilityFilters)=>void}) {
 return <div className="my-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{filterOptions.map(f=><label key={f.key} className="min-w-0 text-xs font-semibold text-slate-700">{f.label}<select aria-label={f.label} value={filters[f.key]??""} onChange={e=>onChange({...filters,[f.key]:e.target.value})} className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2 text-sm font-normal">{f.options.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label>)}</div>;
}
export function CapabilityDetails({capability:c,reviewed}:{capability:Capability;reviewed:string}) {
 const fields=[["Platform",c.platform?.join(" / ")||unknown],["LVV scale",c.lvvScaleL?c.lvvScaleL+" L":unknown],["Reported GMP service stage",stageLabel(c.stages)],["GMP plasmid",c.plasmid?"Offering reported":unknown],["Fill-finish",c.fillFinish?"Offering reported":unknown]];
 return <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm">
   <dl className="grid grid-cols-2 gap-x-3 gap-y-2 sm:grid-cols-3">{fields.map(([label,value])=><div key={label}><dt className="text-xs font-semibold text-slate-600">{label}</dt><dd className={value===unknown?"text-xs text-slate-500":"font-medium text-teal-900"}>{value}</dd></div>)}</dl>
   {[c.scaleNote,c.stageNote,c.integrationNote].filter(Boolean).map((note,i)=><p key={i} className="mt-2 text-xs leading-5 text-slate-600">{note}</p>)}
   <dl className="mt-3 grid gap-2 border-t border-slate-200 pt-3">{[["Process / analytical services",c.processServices],["Facility infrastructure",c.facilityCapacity],["Advertised annual LVV capacity",c.annualCapacity],["Reported LVV track record",trackRecordLabel(c.experienceLevel)],["GMP experience / evidence scope",c.experience]].map(([label,value])=><div key={label}><dt className="text-xs font-semibold text-slate-600">{label}</dt><dd className="text-xs leading-5 text-slate-700">{value||unknown}</dd></div>)}</dl>
   <p className="mt-2 text-xs text-slate-500">Reported capacity is not confirmed available capacity. Experience may be network-wide. Missing evidence does not mean the capability is absent.</p>
   {c.update&&<p className="mt-2 border-t border-slate-200 pt-2 text-xs leading-5 text-slate-700"><strong>Public capacity / regulatory update:</strong> {c.update}</p>}
   <p className="mt-2 text-xs text-slate-600"><strong>Last public-source review:</strong> <time dateTime={reviewed}>{reviewed}</time>{c.checked&&<> · <strong>Capability source reviewed:</strong> <time dateTime={c.checked}>{c.checked}</time></>}{!c.checked&&<> · <strong>Capability source review date:</strong> not recorded</>}{c.intelligenceChecked&&<> · <strong>Intelligence reviewed:</strong> <time dateTime={c.intelligenceChecked}>{c.intelligenceChecked}</time></>} · Not independently confirmed with the supplier. <a href={methodologyPath} className="underline">Editorial methodology</a>.</p>
   {c.sources&&<div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">{c.sources.map((s,i)=><a key={s} href={s} target="_blank" rel="noopener noreferrer" className="text-xs text-teal-800 underline">Capability source {i+1} ↗</a>)}</div>}
 </div>;
}
