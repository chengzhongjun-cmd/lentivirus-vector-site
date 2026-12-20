"use client";
import {useState} from "react";
import {useSearchParams} from "next/navigation";
const types = [["biotech","CDMO / biotech"],["supplier","Supplier / technology provider"],["research","Research / strategic partner"],["toolkit","Educational toolkit"],["editorial","Editorial / correction"]];
const resources = ["LVV transfer checklist","CDMO scorecard","CMC risk matrix","Process characterization study plan","AI-CMC documentation workflow"];
export default function InquiryForm({contact}:{contact:string}) {
 const params=useSearchParams();
 const initial=params.get("type")??"";
 const [type,setType]=useState(types.some(t=>t[0]===initial)?initial:"biotech");
 const resourceIndex=Number(params.get("resource")??-1);
 const [name,setName]=useState("");
 const [email,setEmail]=useState("");
 const [org,setOrg]=useState("");
 const [message,setMessage]=useState(initial==="toolkit" && resources[resourceIndex] ? "I would like to request the "+resources[resourceIndex]+".":"");
 const [copied,setCopied]=useState(false);
 const body=()=>`Inquiry: ${types.find(t=>t[0]===type)?.[1]}\nName: ${name}\nEmail: ${email}\nOrganization: ${org}\n\n${message}`;
 const field="mt-2 block w-full rounded-lg border border-slate-300 bg-white p-3 font-normal";
 return <form className="mt-8 space-y-5 rounded-2xl border bg-slate-50 p-6" onSubmit={async e=>{e.preventDefault();if(contact){window.location.href="mailto:"+contact+"?subject="+encodeURIComponent("LentivirusVector.com inquiry: "+type)+"&body="+encodeURIComponent(body());}else{try{await navigator.clipboard.writeText(body());setCopied(true)}catch{setCopied(false)}}}}>
   <label className="block font-semibold">Inquiry type<select className={field} value={type} onChange={e=>setType(e.target.value)}>{types.map(([v,l])=><option value={v} key={v}>{l}</option>)}</select></label>
   <label className="block font-semibold">Name<input className={field} required value={name} onChange={e=>setName(e.target.value)} autoComplete="name"/></label>
   <label className="block font-semibold">Work email<input className={field} required type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label>
   <label className="block font-semibold">Organization (optional)<input className={field} value={org} onChange={e=>setOrg(e.target.value)} autoComplete="organization"/></label>
   <label className="block font-semibold">What would you like to discuss?<textarea className={field} required rows={5} value={message} onChange={e=>setMessage(e.target.value)}/></label>
   {!contact&&<p role="status" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">The collaboration inbox is not configured yet. You can copy your inquiry for later; nothing is sent or stored by this form.</p>}
   <button type="submit" className="rounded-lg bg-slate-950 px-5 py-3 font-semibold text-white">{contact?"Open email draft":"Copy inquiry draft"}</button>
   {copied&&<p role="status" className="text-teal-800">Draft copied. Your inquiry has not been sent.</p>}
   {contact&&<p className="text-sm text-slate-600">Contact: <a className="underline" href={"mailto:"+contact}>{contact}</a>. Review the draft before sending.</p>}
 </form>;
}
