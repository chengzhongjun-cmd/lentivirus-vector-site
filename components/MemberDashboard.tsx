"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { MemberDownload, MemberLogin, memberError, memberRequest, memberButtonClass } from "@/components/MemberActions";
import { validAssessment, validNames, type MemberItem } from "@/lib/member-validation";
import Scorecard from "@/app/(en)/tools/cdmo-scorecard/Scorecard";
import { rows } from "@/lib/global-cdmo";

const field = "block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm";
const primary = "rounded-lg bg-teal-800 px-4 py-2 font-semibold text-white hover:bg-teal-900 disabled:opacity-50";
const downloads = [
  ["global","Global CDMO database"],["us","U.S. CDMO database"],["asia","Asia CDMO database"],["europe","Europe & UK CDMO database"],["plasmid","GMP plasmid suppliers"],["upstream","Upstream suppliers"],["downstream","Downstream suppliers"],["clinical","Clinical tracker data"],["sales-model","Anito-cel vs. cilta-cel sales model (Excel)"],
];
export default function MemberDashboard() {
  const [email,setEmail]=useState<string|null>(null);
  const [phase,setPhase]=useState<"loading"|"enabled"|"disabled"|"error">("loading");
  const [items,setItems]=useState<MemberItem[]>([]);
  const [programs,setPrograms]=useState<string[]>([]);
  const [program,setProgram]=useState("all");
  const [title,setTitle]=useState("");
  const [names,setNames]=useState<string[]>([]);
  const [supplier,setSupplier]=useState("");
  const [busy,setBusy]=useState(false);
  const [status,setStatus]=useState("");
  const [opened,setOpened]=useState<MemberItem|null>(null);

  const loadItems = useCallback(async () => {
    const res=await memberRequest("items");
    if(!res.ok) {
      if(res.status===401){setEmail(null);setItems([]);setOpened(null);}
      throw Error(await memberError(res));
    }
    const data=await res.json();
    setItems(data.items);setPrograms(data.programs);
  }, []);
  const load = useCallback(async () => {
    try {
      const res=await memberRequest("session");
      if(!res.ok)throw Error(await memberError(res));
      const data=await res.json();
      setEmail(data.member?.email??null);setPhase(data.enabled?"enabled":"disabled");
      if(data.member)await loadItems();
    } catch(e){setStatus(e instanceof Error?e.message:"Membership unavailable.");setPhase("error");}
  }, [loadItems]);
  useEffect(()=>{let active=true;void Promise.resolve().then(()=>{if(active)return load();});return()=>{active=false;};},[load]);
  async function mutate(body:unknown, message:string) {
    if(busy)return;
    setBusy(true);setStatus("");
    try{
      const res=await memberRequest("items",body);
      if(!res.ok){if(res.status===401){setEmail(null);setItems([]);setOpened(null);}throw Error(await memberError(res));}
      await loadItems();setStatus(message);
    }catch(e){setStatus(e instanceof Error?e.message:"Unable to save changes.");}
    finally{setBusy(false);}
  }
  async function logout(){
    setBusy(true);setStatus("");
    try{
      const res=await memberRequest("auth",{action:"logout"});
      if(!res.ok)throw Error(await memberError(res));
      const data=await res.json();
      setEmail(null);setItems([]);setOpened(null);setTitle("");setNames([]);setSupplier("");setProgram("all");
      if(data.revoked===false)setStatus("Signed out on this device. Remote session revocation could not be confirmed.");
    }catch(e){setStatus(e instanceof Error?e.message:"Unable to sign out.");}
    finally{setBusy(false);}
  }
  function submitShortlist(e:FormEvent<HTMLFormElement>){
    e.preventDefault();if(!title.trim()||!names.length)return;
    void mutate({kind:"shortlist",title,payload:{names}},"Shortlist saved.");
  }
  const shortlistOptions=[...new Set(rows.map(r=>r.name))].sort((a,b)=>a.localeCompare(b));
  if(!email) return <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr]">
    <section><h1 className="text-4xl font-bold tracking-tight">Your free member account</h1><p className="mt-4 text-lg text-slate-600">Access research downloads and keep your own decision-support workspace.</p>
      <ul className="mt-6 list-disc space-y-3 pl-5 text-slate-700"><li>Complete directory and clinical tracker CSV files</li><li>Sales forecasting Excel workbook</li><li>Saved CDMO assessments and supplier shortlists</li><li>Clinical tracker update notifications in your dashboard</li></ul>
      <p className="mt-6 text-sm text-slate-600">No payment required. Articles, directory browsing, clinical tracker, baseline calculator and general inquiries remain public.</p>
    </section>
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h2 className="text-xl font-bold">Sign in or create an account</h2><p className="my-3 text-sm text-slate-600">Use your email address. No password to remember.</p>
      {phase==="enabled"?<MemberLogin onSuccess={()=>void load()}/>:<p role="status" className="text-sm">{phase==="loading"?"Checking membership…":phase==="disabled"?"Membership registration is not enabled yet.":"Membership service unavailable. Please try again later."}</p>}
      {status&&<p role="status" className="mt-2 text-sm">{status}</p>}
    </section>
  </div>;
  return <div className="space-y-8">
    <header className="flex flex-wrap items-center justify-between gap-4"><div><h1 className="text-3xl font-bold">Member workspace</h1><p className="mt-1 break-all text-sm text-slate-600">{email} · Free membership</p></div><button type="button" className={memberButtonClass} onClick={logout} disabled={busy}>Sign out</button></header>
    <p role="status" className="text-sm text-slate-700">{status}</p>
    <section className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="text-xl font-bold">Downloads</h2><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{downloads.map(([dataset,label])=><MemberDownload key={dataset} dataset={dataset} label={label}/>)}</div></section>
    <section className="rounded-xl border border-slate-200 bg-white p-5"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl font-bold">Saved CDMO comparisons</h2><a href="/tools/cdmo-scorecard" className="font-semibold text-teal-800 underline">New comparison</a></div>
      {items.filter(i=>i.kind==="comparison").length===0?<p className="mt-4 text-sm text-slate-600">Save your customized scorecard to return to it later.</p>:<ul className="mt-4 divide-y divide-slate-200">{items.filter(i=>i.kind==="comparison").map(item=><li className="flex flex-wrap items-center justify-between gap-3 py-3" key={item.id}><span className="break-all font-semibold">{item.title}</span><div className="flex gap-2"><button className={memberButtonClass} type="button" onClick={()=>setOpened(item)}>Open</button><button className={memberButtonClass} type="button" disabled={busy} onClick={()=>{if(opened?.id===item.id)setOpened(null);void mutate({action:"delete",id:item.id},"Comparison removed.");}}>Remove</button></div></li>)}</ul>}
      {opened&&validAssessment(opened.payload.assessment)&&<div className="mt-4 border-t border-slate-200 pt-4"><button type="button" className="text-sm font-semibold text-teal-800 underline" onClick={()=>setOpened(null)}>Close comparison</button><Scorecard key={opened.id} initialAssessment={opened.payload.assessment}/></div>}
    </section>
    <section className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="text-xl font-bold">Supplier shortlists</h2>
      <form className="mt-4 max-w-xl space-y-3" onSubmit={submitShortlist}>
        <label className="block text-sm font-medium">Shortlist name<input className={field} value={title} onChange={e=>setTitle(e.target.value)} required maxLength={160} placeholder="e.g. Phase 1 LVV manufacturing"/></label>
        <label className="block text-sm font-medium">Add a CDMO or other supplier<input list="member-suppliers" value={supplier} onChange={e=>setSupplier(e.target.value)} className={field} maxLength={150} placeholder="Enter or select supplier name"/></label>
        <datalist id="member-suppliers">{shortlistOptions.map(name=><option key={name} value={name}/>)}</datalist>
        <button type="button" className={memberButtonClass} disabled={!supplier.trim()||names.length>=30} onClick={()=>{const name=supplier.trim();setNames(old=>old.includes(name)?old:[...old,name]);setSupplier("");}}>Add supplier</button>
        <ul className="space-y-1">{names.map(name=><li key={name} className="flex items-center justify-between gap-2 rounded bg-slate-50 px-3 py-2 text-sm"><span className="break-all">{name}</span><button type="button" className="text-teal-800 underline" onClick={()=>setNames(old=>old.filter(n=>n!==name))}>Remove</button></li>)}</ul>
        <button type="submit" className={primary} disabled={busy||!names.length}>Save shortlist</button>
      </form>
      <ul className="mt-5 divide-y divide-slate-200">{items.filter(i=>i.kind==="shortlist").map(item=><li className="py-3" key={item.id}><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="break-all font-semibold">{item.title}</h3><button type="button" className={memberButtonClass} disabled={busy} onClick={()=>void mutate({action:"delete",id:item.id},"Shortlist removed.")}>Remove</button></div>{validNames(item.payload.names)&&<p className="mt-1 break-words text-sm text-slate-600">{item.payload.names.join(" · ")}</p>}</li>)}</ul>
      <a href="/request-cdmo-shortlist" className="mt-3 inline-block font-semibold text-teal-800 underline">Request an editorial shortlist</a>
    </section>
    <section className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="text-xl font-bold">Clinical update alerts</h2><p className="mt-2 text-sm text-slate-600">Follow a program or all programs. New or changed published tracker records are flagged here when you return; no email notifications are sent.</p>
      <div className="mt-4 flex flex-wrap items-center gap-3"><label className="min-w-48 text-sm font-medium">Program<select className={field} value={program} onChange={e=>setProgram(e.target.value)}><option value="all">All clinical programs</option>{programs.map(p=><option key={p}>{p}</option>)}</select></label><button type="button" disabled={busy} className={primary+" self-end"} onClick={()=>void mutate({kind:"alert",title:program==="all"?"All clinical programs":program,payload:{program}},"Clinical program followed.")}>Follow</button></div>
      <ul className="mt-4 divide-y divide-slate-200">{items.filter(i=>i.kind==="alert").map(item=><li className="flex flex-wrap items-center justify-between gap-3 py-3" key={item.id}><div><p className="font-semibold">{item.title}</p><p className={item.updated?"font-semibold text-teal-800":"text-sm text-slate-600"}>{item.updated?"Tracker has changed":"Up to date"}</p></div><div className="flex flex-wrap gap-2"><a href="/tracker" className={memberButtonClass}>Open tracker</a>{item.updated&&<button type="button" disabled={busy} className={memberButtonClass} onClick={()=>void mutate({action:"read",id:item.id},"Marked as read.")}>Mark read</button>}<button type="button" disabled={busy} className={memberButtonClass} onClick={()=>void mutate({action:"delete",id:item.id},"Alert removed.")}>Unfollow</button></div></li>)}</ul>
    </section>
    <p className="text-xs text-slate-600">Only store non-confidential information. For account deletion, contact the editorial team through the <a className="underline" href="/collaborate?type=editorial">public contact form</a>.</p>
  </div>;
}
