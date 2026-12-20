"use client";
import {useState} from "react";
const rows=[
 {sponsor:"Legend Biotech",program:"LB2501",target:"CD19/CD20",cohort:"19",date:"ASH 2026 abstract",dose:"See source",durability:"Not standardized",source:"https://onlineprogram.hematology.org/paper-details.aspx?pid=691701"},
 {sponsor:"CARsgen",program:"CT1182",target:"CD19/CD20",cohort:"6",date:"Nov 22, 2026 disclosure",dose:"See source",durability:"See source",source:"https://www.prnewswire.com/news-releases/carsgen-presents-first-clinical-data-on-its-in-vivo-car-t-product-candidate-ct1182-302947651.html"},
 {sponsor:"Kelonia",program:"KLN-1010",target:"BCMA",cohort:"18 dosed",date:"ASCO 2026 expanded cohort",dose:"See cited dose table",durability:"See source",source:"https://www.onclive.com/view/in-vivo-car-t-cell-therapy-drives-responses-and-mrd-negativity-in-r-r-myeloma"},
 {sponsor:"EsoBiotec",program:"ESO-T01",target:"BCMA",cohort:"5",date:"2026 phase 1 report",dose:"See source",durability:"See extended follow-up",source:"https://www.nature.com/articles/s41591-026-04704-z"},
];
export default function ClinicalTracker(){
 const [target,setTarget]=useState("All");
 const [search,setSearch]=useState("");
 const filtered=rows.filter(r=>(target==="All"||r.target===target)&&(r.sponsor+" "+r.program).toLowerCase().includes(search.trim().toLowerCase()));
 return <section className="mt-8"><div className="flex flex-wrap gap-4 items-end"><label className="font-semibold">Target<select value={target} onChange={e=>setTarget(e.target.value)} className="mt-2 block rounded-lg border bg-white p-3"><option>All</option><option>CD19/CD20</option><option>BCMA</option></select></label><label className="font-semibold">Sponsor or program<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search programs" className="mt-2 block rounded-lg border bg-white p-3"/></label><p className="text-sm text-slate-600" aria-live="polite">{filtered.length} programs</p></div><div className="mt-6 overflow-x-auto rounded-xl border border-slate-200"><table className="w-full min-w-[780px] text-left text-sm"><thead className="bg-slate-100"><tr>{["Sponsor / program","Target","Reported cohort","Disclosure","Dose","Durability","Source"].map(h=><th className="p-4" key={h} scope="col">{h}</th>)}</tr></thead><tbody>{filtered.map(r=><tr className="border-t" key={r.program}><td className="p-4 font-semibold">{r.sponsor}<p className="font-normal">{r.program}</p></td>{[r.target,r.cohort,r.date,r.dose,r.durability].map((v,i)=><td className="p-4" key={i}>{v}</td>)}<td className="p-4"><a href={r.source} className="text-teal-800 underline" target="_blank" rel="noreferrer">Disclosure</a></td></tr>)}</tbody></table>{!filtered.length&&<p className="p-4">No matching programs.</p>}</div></section>
}
