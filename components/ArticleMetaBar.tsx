"use client";

import { useState } from "react";
import { SITE } from "@/lib/editorial";

export default function ArticleMetaBar({title,date,category,slug,minutes}: {title:string;date:string|null;category:string;slug:string;minutes:number}) {
  const [feedback,setFeedback]=useState("");
  const url=SITE+"/articles/"+slug;
  async function copy(text:string,label:string) {
    try { await navigator.clipboard.writeText(text);setFeedback(label+" copied"); }
    catch { setFeedback("Could not copy automatically. Use your browser’s share or copy function."); }
  }
  async function share() {
    if(navigator.share) { try {await navigator.share({title,url});}catch{ /* cancellation needs no error */ } }
    else await copy(url,"Link");
  }
  return <div className="article-meta-bar my-4 rounded-lg border border-slate-200 bg-white px-3 py-3 text-xs text-slate-700 shadow-sm md:sticky md:top-[65px] md:z-30">
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <span className="rounded bg-teal-50 px-2 py-1 font-semibold text-teal-900">{category}</span>
      <span>{date?<>Published <time dateTime={date}>{date}</time></>:"Publication date not recorded"}</span>
      <span>Last updated: not recorded</span>
      <span>~{minutes} min read</span>
      <div className="flex flex-wrap gap-3 md:ml-auto"><button type="button" onClick={()=>copy("LentivirusVector.com editorial team. "+title+". "+(date??"n.d.")+". "+url,"Citation")} className="font-semibold text-teal-800 underline">Copy citation</button><button type="button" onClick={share} className="font-semibold text-teal-800 underline">Share</button></div>
    </div>
    {feedback&&<p role="status" className="mt-2 text-teal-900">{feedback}</p>}
  </div>;
}
