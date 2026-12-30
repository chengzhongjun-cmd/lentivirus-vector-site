"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { trackConversion } from "@/lib/analytics";
import type { AssessmentData, MemberKind } from "@/lib/member-validation";

export const memberButtonClass = "rounded-lg border border-teal-700 bg-white px-3 py-2 text-sm font-semibold text-teal-900 hover:bg-teal-50 disabled:opacity-50";
const inputClass = "mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-950";
export async function memberRequest(path: string, body?: unknown) {
  return fetch("/api/member/" + path, { cache: "no-store", credentials: "same-origin", ...(body === undefined ? {} : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }) });
}
export async function memberError(response: Response) {
  const data = await response.json().catch(() => null);
  return typeof data?.error === "string" ? data.error : "Unable to complete the request. Please try again.";
}
export function MemberLogin({ onSuccess }: { onSuccess: () => void }) {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setStatus("");
    try {
      const response = await memberRequest("auth", sent ? { action: "verify", email, code } : { action: "send", email, agreed });
      if (!response.ok) { setStatus(await memberError(response)); return; }
      if (sent) {
        trackConversion("member_login", {});
        onSuccess();
      } else { setSent(true); setStatus("Check your inbox for the six-digit code."); }
    } catch { setStatus("Unable to contact the membership service. Please try again."); }
    finally { setBusy(false); }
  }
  return <form onSubmit={submit} className="space-y-4">
    <label className="block text-sm font-medium">Email address
      <input className={inputClass} type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} readOnly={sent} required maxLength={254}/>
    </label>
    {sent ? <label className="block text-sm font-medium">Email verification code
      <input className={inputClass} inputMode="numeric" autoComplete="one-time-code" value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,"").slice(0,6))} required pattern="[0-9]{6}" maxLength={6}/>
    </label> : <label className="flex items-start gap-2 text-sm leading-6"><input className="mt-1.5" type="checkbox" checked={agreed} onChange={e=>setAgreed(e.target.checked)} required/><span>I accept the <a href="/terms" target="_blank" rel="noreferrer" className="underline">terms</a> and <a href="/privacy" target="_blank" rel="noreferrer" className="underline">privacy notice</a>.</span></label>}
    <button type="submit" disabled={busy} className="w-full rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900 disabled:opacity-50">{busy?"Please wait…":sent?"Verify & sign in":"Send sign-in code"}</button>
    {sent&&<button type="button" disabled={busy} className="text-sm text-teal-800 underline" onClick={()=>{setSent(false);setCode("");setStatus("");}}>Change email or request a new code</button>}
    <p role="status" className="text-sm text-slate-700">{status}</p>
  </form>;
}
function LoginDialog({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(()=>{ref.current?.showModal();},[]);
  return <dialog ref={ref} onCancel={onClose} className="fixed inset-0 m-auto max-h-[90dvh] w-[92vw] max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl backdrop:bg-slate-950/60" aria-label="Free membership sign-in">
    <div className="mb-4 flex items-start justify-between gap-4"><div><h2 className="text-xl font-bold text-slate-950">Sign in or create a free account</h2><p className="mt-2 text-sm text-slate-600">No password or credit card. Public resources remain free to browse.</p></div><button type="button" onClick={onClose} className="rounded px-2 text-xl" aria-label="Close sign-in">×</button></div>
    <MemberLogin onSuccess={onSuccess}/>
  </dialog>;
}
function MemberAction({ label, action, success }: { label: string; action: () => Promise<Response>; success: (res: Response) => Promise<string> }) {
  const [busy,setBusy]=useState(false);
  const [login,setLogin]=useState(false);
  const [status,setStatus]=useState("");
  const inFlight=useRef(false);
  async function run() {
    if(inFlight.current) return;
    inFlight.current=true;setBusy(true);setStatus("");
    try {
      const response=await action();
      if(response.status===401) {setLogin(true);return;}
      if(!response.ok) {setStatus(await memberError(response));return;}
      setStatus(await success(response));
    } catch {setStatus("Could not complete the request. Please try again.");}
    finally {inFlight.current=false;setBusy(false);}
  }
  return <div className="inline-flex max-w-full flex-col items-start gap-1 align-top">
    <button type="button" disabled={busy} onClick={run} className={memberButtonClass}>{busy?"Working…":label}</button>
    {status&&<span role="status" className="max-w-64 text-xs leading-5 text-slate-700">{status}</span>}
    {login&&<LoginDialog onClose={()=>setLogin(false)} onSuccess={()=>{setLogin(false);void run();}}/>}
  </div>;
}
async function startDownload(res: Response, dataset: string) {
  const filename=/filename="([^"]+)"/.exec(res.headers.get("content-disposition")??"")?.[1]??"download";
  const url=URL.createObjectURL(await res.blob());
  const a=document.createElement("a"); a.href=url; a.download=filename; document.body.appendChild(a); a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
  trackConversion("member_download",{dataset});
  return "Download started.";
}
export function MemberDownload({ dataset, label }: { dataset: string; label?: string }) {
  return <MemberAction label={label??"Download full CSV · Free account"} action={()=>memberRequest("download?dataset="+encodeURIComponent(dataset))} success={res=>startDownload(res,dataset)}/>;
}
export function DownloadAssessment({assessment}:{assessment:AssessmentData}) {
  return <MemberAction label="Download assessment CSV" action={()=>memberRequest("download",assessment)} success={res=>startDownload(res,"scorecard")}/>;
}
export function SaveMemberItem({ kind, title, payload, label }: { kind:MemberKind; title:string; payload: Record<string,unknown>; label:string }) {
  return <MemberAction label={label} action={()=>memberRequest("items",{kind,title,payload})} success={async()=>{
    trackConversion("member_save",{ kind });
    return kind==="alert"?"Following in your member account.":"Saved to your member account.";
  }}/>;
}
export function MemberGate({ children }: { children: ReactNode }) {
  const [state,setState]=useState<"loading"|"signedIn"|"signedOut"|"disabled"|"error">("loading");
  useEffect(()=>{
    let active=true;
    memberRequest("session").then(async res=>{
      if (!res.ok) throw Error();
      const data=await res.json();
      if(active)setState(data.member?"signedIn":data.enabled?"signedOut":"disabled");
    }).catch(()=>{if(active)setState("error");});
    return()=>{active=false;};
  },[]);
  if(state==="signedIn")return <>{children}</>;
  return <section className="rounded-xl border border-slate-200 bg-white p-5">
    <h2 className="text-xl font-bold">Free membership required</h2>
    <p className="my-3 text-sm text-slate-600">Sign in to create or request a shortlist. You can still <a href="/collaborate" className="text-teal-800 underline">submit a general inquiry without an account</a>.</p>
    {state==="signedOut"?<MemberLogin onSuccess={()=>setState("signedIn")}/>:<p role="status" className="text-sm">{state==="loading"?"Checking membership…":state==="disabled"?"Membership is not enabled yet.":"Membership is temporarily unavailable. Please try again later."}</p>}
  </section>;
}
