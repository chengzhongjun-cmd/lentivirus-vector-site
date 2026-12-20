"use client";
import { useState } from "react";

const fields = [
  { key: "stage", label: ["Development stage","开发阶段"], options: [["Preclinical","临床前"],["Phase I/II","I/II 期"],["PPQ readiness","PPQ 准备"]] },
  { key: "format", label: ["Production format","生产形式"], options: [["Adherent","贴壁"],["Suspension","悬浮"],["Stable producer","稳定生产细胞"]] },
  { key: "harvest", label: ["Harvest window evidence","收获窗口证据"], options: [["Not characterized","尚未表征"],["Preliminary evidence","初步证据"],["Documented and reviewed","已有文件并审阅"]] },
  { key: "recovery", label: ["DSP recovery evidence","下游回收率证据"], options: [["Unknown / variable","未知或波动"],["Measured on limited runs","少量批次测量"],["Consistent and documented","一致且有记录"]] },
  { key: "analytics", label: ["Analytical maturity","分析方法成熟度"], options: [["Early methods","早期方法"],["Phase-appropriate qualification","阶段适宜确认"],["Established performance evidence","已建立性能证据"]] },
] as const;
export default function RiskScoring({lang}: {lang: "en"|"zh"}) {
 const zh = lang === "zh", l = zh ? 1 : 0;
 const [values,setValues] = useState([1,1,0,0,0]);
 const stage = values[0];
 const rows = [
  {label: zh?"收获窗口":"Harvest evidence", score: 2-values[2], action: zh?"核对现有表征及记录。":"Review existing characterization and documentation."},
  {label: zh?"下游回收":"DSP recovery evidence", score: 2-values[3], action: zh?"审阅既有回收率数据和批间一致性。":"Review existing recovery records and batch consistency."},
  {label: zh?"分析方法":"Analytical readiness", score: 2-values[4], action: zh?"确认阶段适宜的分析证据。":"Confirm phase-appropriate analytical evidence."},
 ];
 const total = rows.reduce((a,b)=>a+b.score,0);
 const level = total >= (stage===2?3:4) ? 2 : total >= 2 ? 1 : 0;
 const status = (n:number)=> (zh?["较低","中等","较高"]:["Lower","Moderate","Higher"])[n];
 return <div className="risk-print rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
   <h3 className="text-2xl font-bold">{zh?"CMC 风险筛查":"CMC readiness assessment"}</h3>
   <p className="mt-2 text-sm text-slate-600">{zh?"教育性证据成熟度评估；非验证模型或放行标准。":"Educational evidence-gap screening, not a validated risk model or release criterion."}</p>
   <div className="mt-6 grid gap-4 sm:grid-cols-2">{fields.map((f,i)=><label key={f.key} className="text-sm font-semibold">{f.label[l]}<select value={values[i]} onChange={e=>setValues(prev=>prev.map((v,j)=>i===j?Number(e.target.value):v))} className="mt-2 block w-full rounded-lg border border-slate-300 bg-white p-3 text-sm font-normal">{f.options.map((o,j)=><option value={j} key={o[0]}>{o[l]}</option>)}</select></label>)}</div>
   <div aria-live="polite" className="mt-6 rounded-xl bg-slate-50 p-5"><p className="text-sm text-slate-600">{zh?"证据缺口评分":"Evidence-gap score"}</p><p className="mt-2 text-3xl font-bold text-teal-800">{total}/6 · {status(level)}</p><p className="mt-2 text-sm">{zh?"生产形式用于报告背景；不因形式本身增加风险分。PPQ 的高风险阈值更严格。":"Format is recorded as context; it is not inherently scored. PPQ has a stricter high-risk threshold."}</p></div>
   <ul className="mt-4 space-y-3">{rows.map(r=><li key={r.label} className="border-b border-slate-200 pb-3"><div className="flex justify-between gap-2 font-semibold"><span>{r.label}</span><span className={r.score===2?"text-amber-800":"text-teal-800"}>{status(r.score)}</span></div><p className="mt-1 text-sm text-slate-600">{r.action}</p></li>)}</ul>
   <p className="mt-4 text-xs text-slate-600">{zh?"每项 0–2 分；总分 0–6。一般 0–1 较低、2–3 中等、4–6 较高；PPQ ≥3 较高。":"Each evidence gap scores 0–2, total 0–6. Lower 0–1, moderate 2–3, higher 4–6; PPQ higher at ≥3."}</p>
   <button onClick={()=>window.print()} className="mt-5 w-full rounded-xl bg-slate-950 px-5 py-3 font-semibold text-white">{zh?"打印 / 保存 PDF":"Print / save as PDF"}</button>
 </div>;
}
